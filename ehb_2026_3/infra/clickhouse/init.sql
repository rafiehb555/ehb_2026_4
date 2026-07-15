-- EHB ClickHouse — Phase 4 analytics warehouse
-- Hot AI logs migrate from Mongo here after 30 days.
-- Read-heavy analytics queries (DAU, retention, cost analysis) hit ClickHouse.
-- Single-node MergeTree configs · Phase 5 will move to ReplicatedMergeTree.

CREATE DATABASE IF NOT EXISTS ehb;

-- ============================== ai_calls ===================================
-- Every AI call logged here (after Mongo → CH migration cron)
-- Partitioned by month, sorted by user+time for fast user-history queries.
CREATE TABLE IF NOT EXISTS ehb.ai_calls (
    ts          DateTime64(3) CODEC(Delta, ZSTD),
    user_id     String        CODEC(ZSTD),
    module      LowCardinality(String),  -- WMS / OLS / HPS / JPS / GSM / FRX
    model       LowCardinality(String),  -- gpt-4 / gpt-4o-mini / embedding-3-small / whisper-1
    intent      LowCardinality(String),  -- find / ask / live / plan / fill / buy / create / voice
    stl_level   UInt8,                   -- 0-10
    ai_level    UInt8,                   -- 0-10
    country     LowCardinality(String),  -- PK / AE / SA / TR / MY / ...
    tokens_in   UInt32,
    tokens_out  UInt32,
    latency_ms  UInt32,
    cost_usd    Decimal(10, 6),
    status      LowCardinality(String),  -- ok / quota / blocked / error
    feedback    Int8                      -- -1 (👎) / 0 (none) / 1 (👍)
)
ENGINE = MergeTree()
PARTITION BY toYYYYMM(ts)
ORDER BY (user_id, ts)
TTL toDateTime(ts) + INTERVAL 2 YEAR
SETTINGS index_granularity = 8192;

-- Pre-aggregated daily roll-up (refreshed every 5min)
CREATE MATERIALIZED VIEW IF NOT EXISTS ehb.ai_calls_daily
ENGINE = SummingMergeTree()
PARTITION BY toYYYYMM(date)
ORDER BY (date, module, country) AS
SELECT
    toDate(ts) AS date,
    module,
    country,
    count() AS calls,
    sum(tokens_in) AS tokens_in,
    sum(tokens_out) AS tokens_out,
    sum(cost_usd) AS cost_usd,
    avgState(latency_ms) AS avg_latency,
    countIf(feedback = 1)  AS thumbs_up,
    countIf(feedback = -1) AS thumbs_down
FROM ehb.ai_calls
GROUP BY date, module, country;

-- ============================ user_events ==================================
-- Generic event stream (signups, PSS verified, quota hit, upgrade, etc.)
CREATE TABLE IF NOT EXISTS ehb.user_events (
    ts          DateTime64(3) CODEC(Delta, ZSTD),
    user_id     String,
    event       LowCardinality(String),
    country     LowCardinality(String),
    stl_level   UInt8,
    ai_level    UInt8,
    metadata    String                    -- JSON
)
ENGINE = MergeTree()
PARTITION BY toYYYYMM(ts)
ORDER BY (event, ts)
TTL toDateTime(ts) + INTERVAL 5 YEAR;

-- =========================== ai_feedback ===================================
-- Every 👍/👎 with reason category
CREATE TABLE IF NOT EXISTS ehb.ai_feedback (
    ts          DateTime64(3),
    user_id     String,
    response_id String,
    module      LowCardinality(String),
    vote        Int8,                     -- 1 / -1
    reason      LowCardinality(String),   -- wrong_info / not_helpful / too_long / other
    free_text   String
)
ENGINE = MergeTree()
PARTITION BY toYYYYMM(ts)
ORDER BY (module, vote, ts);

-- ============================= retention ===================================
-- Cohort retention pre-computed (rebuilt nightly)
CREATE TABLE IF NOT EXISTS ehb.retention_cohorts (
    cohort_date  Date,
    cohort_size  UInt32,
    day1_active  UInt32,
    day7_active  UInt32,
    day30_active UInt32,
    day90_active UInt32
)
ENGINE = ReplacingMergeTree(cohort_date)
ORDER BY cohort_date;

-- =============================== views ====================================
-- Convenience views for /api/analytics/* endpoints

CREATE VIEW IF NOT EXISTS ehb.v_top_modules_30d AS
SELECT
    module,
    sum(calls)  AS calls,
    sum(cost_usd) AS cost_usd,
    sum(thumbs_up) / nullIf(sum(thumbs_up + thumbs_down), 0) * 100 AS satisfaction_pct
FROM ehb.ai_calls_daily
WHERE date >= today() - 30
GROUP BY module
ORDER BY calls DESC;

CREATE VIEW IF NOT EXISTS ehb.v_dau_30d AS
SELECT toDate(ts) AS date, uniqExact(user_id) AS dau
FROM ehb.ai_calls
WHERE ts >= now() - INTERVAL 30 DAY
GROUP BY date
ORDER BY date;
