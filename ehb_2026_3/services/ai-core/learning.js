/**
 * AI Core — Learning System
 *
 * Logs user actions + suggestion accept/ignore rates.
 * Phase 1: in-memory event log (limited to 1000 most-recent events).
 * Phase 2: persist to Mongo, run aggregation pipeline.
 *
 * Spec: ehb-info/10-ai-system/AI-ARCHITECTURE-PREMIUM.md §Learning
 */

const MAX_EVENTS = 1000;
const _eventLog = [];

// Counters per (industry, suggestionType)
const _suggestionStats = {}; // { 'WMS:suggestion': { shown: 5, accepted: 2 } }

/**
 * Log an event (any user-visible action or AI response).
 */
function logEvent(event) {
  if (!event || !event.event) return;
  const enriched = { ...event, ts: Date.now() };
  _eventLog.unshift(enriched);
  if (_eventLog.length > MAX_EVENTS) _eventLog.length = MAX_EVENTS;

  // Update suggestion stats if applicable
  if (event.event === 'suggestion_shown' && event.industry && event.suggestionType) {
    const k = `${event.industry}:${event.suggestionType}`;
    _suggestionStats[k] = _suggestionStats[k] || { shown: 0, accepted: 0, ignored: 0 };
    _suggestionStats[k].shown += 1;
  }
  if (event.event === 'suggestion_accepted') {
    const k = `${event.industry}:${event.suggestionType}`;
    if (_suggestionStats[k]) _suggestionStats[k].accepted += 1;
  }
  if (event.event === 'suggestion_ignored') {
    const k = `${event.industry}:${event.suggestionType}`;
    if (_suggestionStats[k]) _suggestionStats[k].ignored += 1;
  }
}

/**
 * Get accept-rate for a suggestion type (for re-ranking).
 * Returns 0-1.
 */
function getAcceptRate(industry, suggestionType) {
  const k = `${industry}:${suggestionType}`;
  const s = _suggestionStats[k];
  if (!s || s.shown === 0) return 0.5; // neutral default
  return s.accepted / s.shown;
}

/**
 * Get top-N most-engaging suggestions across all users (for rebuilding prompts).
 */
function topSuggestions(limit = 10) {
  return Object.entries(_suggestionStats)
    .map(([k, s]) => ({
      key: k,
      industry: k.split(':')[0],
      type: k.split(':')[1],
      shown: s.shown,
      acceptRate: s.shown > 0 ? s.accepted / s.shown : 0,
    }))
    .sort((a, b) => b.acceptRate - a.acceptRate)
    .slice(0, limit);
}

/**
 * Recent events for debug.
 */
function recentEvents(limit = 50) {
  return _eventLog.slice(0, limit);
}

module.exports = { logEvent, getAcceptRate, topSuggestions, recentEvents };
