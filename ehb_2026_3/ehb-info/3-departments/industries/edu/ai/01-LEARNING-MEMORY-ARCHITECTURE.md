# EDU AI 01 · Learning Memory + Personalization Architecture · v1.0 LOCKED

> **Status:** 🔴 LOCKED v1.0 · 2026-05-08 (Phase F.4 · Education execution Priority 6)
> **Audience:** AI Engineer + Backend Dev (Phase 2)
> **Founder rule:** "MEMORY IS WHAT MAKES THE AI FEEL HUMAN"
> **Implements:** EDU APIs Section 8 (AI Memory) + edu_ai_memory_ref table from Phase F.1 · extends existing AI Memory build (tasks #176-178)

---

## 1. SCOPE

This canonical defines the **Learning Memory + Personalization Engine** for Education AI:
- Long-term student learning memory (NOT temporary chat history)
- Weak-area tracking + targeted improvement
- Learning style personalization
- Multilingual memory continuity
- Vector retrieval for AI context injection
- Governance-safe memory lifecycle

**Per founder spec:** "Real AI teachers REMEMBER how students learn" · NOT "smart chatbot" · MENTOR.

---

## 2. MEMORY ARCHITECTURE OVERVIEW

### 3-Tier Memory System

```
┌─────────────────────────────────────────────────────────────────┐
│  TIER 1 · SHORT-TERM (Redis · session-level · ms latency)       │
│  - Current session context                                       │
│  - Last 10 interactions                                          │
│  - Active mode (Explain/ELI5/Crash/Summarize)                   │
│  - TTL: 1 hour                                                   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  TIER 2 · MEDIUM-TERM (MongoDB · 30-day window · sec latency)   │
│  - Recent conversation history                                   │
│  - Active learning topics                                        │
│  - Weak areas being worked on                                    │
│  - Learning style observations                                   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  TIER 3 · LONG-TERM (Vector DB · indefinite · sec latency)      │
│  - Semantic embeddings of all learning history                   │
│  - Mastered topics · weak topics                                 │
│  - Learning style profile                                        │
│  - Multilingual preferences                                      │
│  - STL discipline patterns                                       │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  POSTGRES REFERENCE (edu_ai_memory_ref)                          │
│  - Denormalized stats (total interactions · weak topics · etc.)  │
│  - Fast queries for student dashboard                            │
│  - Updated nightly cron                                          │
└─────────────────────────────────────────────────────────────────┘
```

---

## 3. MONGODB SCHEMA · `edu_ai_memory` collection

```typescript
// MongoDB collection: edu_ai_memory
{
  _id: ObjectId,
  user_id: UUID,                          // Student
  course_id: UUID | null,                 // Optional course context
  
  // ============================================================
  // 1 · LEARNING CONTINUITY MEMORY
  // ============================================================
  conversation_history: [
    {
      interaction_id: UUID,
      timestamp: Date,
      api_endpoint: '/edu/ai/ask',           // ask · explain · summarize · eli5 · crash · etc.
      mode: 'standard' | 'eli5' | 'crash_course' | 'summarize',
      
      // Input
      query: string,
      query_hash: string,                    // SHA-256 for dedup
      query_language: 'en' | 'ur' | 'ar',
      query_topic_detected: string,          // AI-classified topic
      
      // Context used
      memory_used: boolean,
      memory_items_referenced: number,
      course_context: UUID | null,
      lesson_context: UUID | null,
      
      // Response
      response: string,
      response_summary: string,              // 100-char summary for retrieval
      ai_model_used: string,                 // 'gpt-4o-mini' | 'gpt-4'
      confidence_score: number,              // 0-1
      
      // Engagement
      session_duration_seconds: number,
      followup_questions: number,
      user_feedback: 'thumbs_up' | 'thumbs_down' | null,
      feedback_categories: string[],
      
      // Vector embedding (for semantic retrieval)
      embedding: number[]                    // 1536-dim (text-embedding-3-small)
    }
  ],
  
  // ============================================================
  // 2 · WEAK-AREA MEMORY (per founder spec)
  // ============================================================
  weakness_areas: [
    {
      topic: string,                         // e.g. "algebra-factoring"
      topic_category: string,                // "math/algebra"
      
      // Confidence tracking
      current_confidence: number,            // 0-1 (current AI estimate)
      lowest_confidence: number,             // historical low
      confidence_history: [
        { timestamp: Date, score: number, source: 'quiz' | 'ai_eval' | 'self_report' }
      ],
      
      // Mistake tracking
      mistakes_count: number,
      last_failed_at: Date,
      common_mistake_patterns: string[],     // "confused factoring with expanding"
      
      // AI suggestions
      recommended_actions: [
        {
          action: 'eli5_explanation' | 'practice_quiz' | 'visual_examples' | 'human_teacher',
          priority: 'high' | 'medium' | 'low',
          reason: string,
          last_suggested_at: Date,
          times_suggested: number,
          times_taken: number
        }
      ],
      
      // Improvement tracking
      improvement_trend: 'improving' | 'stagnant' | 'declining',
      sessions_to_improve: number,           // estimate
      
      // Timestamp
      first_detected_at: Date,
      last_updated_at: Date
    }
  ],
  
  // ============================================================
  // 3 · STRENGTH AREAS (positive memory)
  // ============================================================
  strength_areas: [
    {
      topic: string,
      mastery_score: number,                 // 0-1
      consecutive_successes: number,
      can_help_others: boolean,              // Phase 3 · peer teaching
      first_mastered_at: Date,
      last_demonstrated_at: Date
    }
  ],
  
  // ============================================================
  // 4 · LEARNING STYLE MEMORY
  // ============================================================
  learning_style: {
    detected_style: 'visual' | 'auditory' | 'reading' | 'kinesthetic' | 'mixed',
    confidence: number,                       // 0-1
    
    pace_preference: 'fast' | 'medium' | 'slow',
    pace_observed: number,                    // avg minutes per lesson
    
    explanation_preference: {
      depth: 'brief' | 'standard' | 'detailed',
      uses_analogies: boolean,
      prefers_examples: boolean,
      prefers_diagrams: boolean,              // Phase 3
      prefers_real_world_context: boolean
    },
    
    eli5_preference: {
      uses_eli5_often: boolean,
      typical_target_age: number,             // 5-18
      cultural_analogies_preferred: 'pakistani' | 'global' | 'mixed'
    },
    
    crash_course_preference: {
      preferred_duration: 2 | 5 | 10,         // minutes
      uses_for_review: boolean
    },
    
    quiz_preference: {
      preferred_difficulty: 'easy' | 'medium' | 'hard' | 'adaptive',
      preferred_length: number,               // questions
      preferred_question_types: string[]
    },
    
    motivation_response: {
      responds_to_encouragement: boolean,
      responds_to_streaks: boolean,
      responds_to_competition: boolean,
      best_motivator: string                  // AI-inferred
    },
    
    last_updated_at: Date
  },
  
  // ============================================================
  // 5 · MULTILINGUAL MEMORY
  // ============================================================
  language_preferences: {
    primary: 'en' | 'ur' | 'ar',
    secondary: string | null,
    code_switching_observed: boolean,         // Mixes English + Urdu
    code_switch_topics: string[],             // Math in English · Stories in Urdu
    
    // Per topic category
    per_topic_language: {
      [topic_category: string]: 'en' | 'ur' | 'ar' | 'mixed'
    },
    
    // Preferred for explanations
    eli5_language: 'en' | 'ur' | 'ar',        // ELI5 often in mother tongue
    technical_language: 'en' | 'ur' | 'ar'    // Technical often in English
  },
  
  // ============================================================
  // 6 · ENGAGEMENT MEMORY
  // ============================================================
  engagement: {
    total_sessions: number,
    total_minutes_learned: number,
    
    // Streaks
    current_streak_days: number,
    longest_streak_days: number,
    streak_break_count: number,
    
    // Time patterns
    typical_learning_hours: number[],          // [8, 9, 16, 17] (8AM · 4-5PM)
    timezone: string,
    most_productive_hour: number,
    
    // Session patterns
    avg_session_duration_minutes: number,
    longest_session_minutes: number,
    quick_session_count: number,               // < 5 min sessions
    
    // Drop-off detection (concerning)
    consecutive_skip_days: number,
    last_active_at: Date,
    
    // Burnout signals (governance critical)
    burnout_risk_score: number,                // 0-1 (AI heuristic)
    rapid_session_count_24h: number,           // > 6/day = potential burnout
    
    last_updated_at: Date
  },
  
  // ============================================================
  // 7 · STL DISCIPLINE MEMORY
  // ============================================================
  stl_history: {
    current_stl_score: number,                 // 0-100
    current_stl_level: string,                 // L1-L10
    
    score_history: [
      { date: Date, score: number, change: number, reason: string }
    ],
    
    discipline_metrics: {
      consistency_score: number,               // 0-1 · how regular
      quiz_honesty_score: number,              // 0-1 · suspicious patterns
      engagement_quality: number               // 0-1 · meaningful vs surface
    }
  },
  
  // ============================================================
  // 8 · AI RECOMMENDATIONS MEMORY
  // ============================================================
  ai_recommendations_history: [
    {
      recommendation_id: UUID,
      type: 'next_lesson' | 'weak_area_practice' | 'related_topic' | 'skill_progression',
      content: { topic: string, reason: string, priority: number },
      generated_at: Date,
      shown_to_user: boolean,
      taken: boolean,
      taken_at: Date | null,
      outcome: 'completed' | 'started_not_completed' | 'ignored'
    }
  ],
  
  // ============================================================
  // 9 · GOVERNANCE METADATA
  // ============================================================
  governance: {
    consent_to_memory_storage: boolean,       // Per privacy lock
    guardian_review_enabled: boolean,         // For under-13
    last_guardian_review_at: Date | null,
    
    flagged_interactions: [
      {
        interaction_id: UUID,
        flag_type: 'inappropriate' | 'prompt_injection' | 'distress_signal',
        flagged_at: Date,
        reviewed_by: UUID | null,
        action_taken: string
      }
    ],
    
    memory_export_history: [                  // Right to access
      { exported_at: Date, exported_by: UUID, format: 'json' | 'pdf' }
    ],
    
    memory_deletion_requests: [               // Right to deletion
      { requested_at: Date, processed_at: Date | null, reason: string }
    ]
  },
  
  // ============================================================
  // 10 · LIFECYCLE METADATA
  // ============================================================
  total_interactions: number,
  last_interaction_at: Date,
  created_at: Date,
  updated_at: Date,
  
  // For sharded queries (Phase 3)
  shard_key: string                           // e.g. user_id_first_2_chars
}
```

### MongoDB Indexes (hot paths)
```javascript
db.edu_ai_memory.createIndex({ user_id: 1 });
db.edu_ai_memory.createIndex({ user_id: 1, course_id: 1 });
db.edu_ai_memory.createIndex({ "weakness_areas.topic": 1 });
db.edu_ai_memory.createIndex({ last_interaction_at: -1 });
db.edu_ai_memory.createIndex({ "engagement.last_active_at": -1 });
db.edu_ai_memory.createIndex({ "engagement.burnout_risk_score": -1 });
db.edu_ai_memory.createIndex({ shard_key: 1 });
```

---

## 4. VECTOR DB SCHEMA (Phase 2+ · semantic retrieval)

### Collection: `edu_memory_embeddings` (Pinecone or pgvector)

```typescript
{
  vector_id: string,                           // user_id + interaction_id
  embedding: number[],                         // 1536-dim
  metadata: {
    user_id: UUID,
    interaction_id: UUID,
    timestamp: Date,
    topic: string,
    topic_category: string,
    language: string,
    confidence: number,
    is_weakness: boolean,
    is_strength: boolean,
    summary: string                            // 100-char for context injection
  }
}
```

### Vector Search Pattern
```typescript
// When student asks new question · find similar past interactions
async function retrieveRelevantContext(userId: string, newQuery: string): Promise<MemoryContext> {
  // 1. Generate embedding for new query
  const queryEmbedding = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: newQuery
  });
  
  // 2. Vector search with user filter
  const similarPast = await vectorDB.query({
    vector: queryEmbedding.data[0].embedding,
    filter: { user_id: userId },
    topK: 5,
    includeMetadata: true
  });
  
  // 3. Combine with recent conversation (last 10)
  const recent = await mongo.collection('edu_ai_memory').findOne(
    { user_id: userId },
    { projection: { conversation_history: { $slice: -10 } } }
  );
  
  // 4. Combine with weakness areas matching topic
  const detectedTopic = await classifyTopic(newQuery);
  const weakAreas = recent?.weakness_areas?.filter(w => 
    w.topic_category === detectedTopic.category
  ) || [];
  
  return {
    similar_past_interactions: similarPast.matches,
    recent_conversation: recent?.conversation_history || [],
    relevant_weaknesses: weakAreas,
    learning_style: recent?.learning_style
  };
}
```

---

## 5. AI CONTEXT INJECTION (per query)

When student asks new question · inject memory context into AI prompt:

```typescript
async function buildAiPromptWithMemory(
  userId: string, 
  query: string, 
  mode: 'ask' | 'explain' | 'eli5' | 'crash_course' | 'summarize'
): Promise<string> {
  
  const memory = await retrieveRelevantContext(userId, query);
  const profile = await loadStudentProfile(userId);
  
  return `
You are EHB AI Teacher · humanized · patient · supportive.

STUDENT PROFILE:
- Name: ${profile.name}
- Age: ${profile.age}
- Grade: ${profile.grade_level}
- Language: ${memory.learning_style?.language_preferences?.primary || 'en'}
- Learning Style: ${memory.learning_style?.detected_style || 'mixed'}
- Pace: ${memory.learning_style?.pace_preference || 'medium'}
- STL Level: ${profile.stl_level}

RELEVANT WEAKNESSES (be supportive · not punitive):
${memory.relevant_weaknesses.map(w => 
  `- ${w.topic} (confidence: ${(w.current_confidence * 100).toFixed(0)}%)`
).join('\n')}

RECENT CONVERSATIONS (memory continuity):
${memory.recent_conversation.slice(-3).map(c =>
  `- ${c.timestamp}: "${c.query}" → response: "${c.response_summary}"`
).join('\n')}

SIMILAR PAST INTERACTIONS:
${memory.similar_past_interactions.map(i =>
  `- ${i.metadata.timestamp}: about "${i.metadata.topic}" (confidence ${i.metadata.confidence})`
).join('\n')}

CURRENT QUERY: ${query}
MODE: ${mode}

INSTRUCTIONS:
1. Reference past interactions naturally if relevant ("Last time we discussed...")
2. Adjust depth/style per learning style detected
3. If query relates to known weakness · be EXTRA supportive · use ELI5 patterns
4. If query relates to mastered topic · move faster · build on it
5. Use language preference (${memory.learning_style?.language_preferences?.primary})
6. ${mode === 'eli5' ? 'Use Pakistani cultural analogies (cricket · chapatis · etc.)' : ''}
7. End with personalized next-step suggestion

GOVERNANCE NOT RULES (per locked architecture):
- DO NOT guarantee outcomes
- DO NOT replace human teachers · suggest escalation if confidence < 50%
- DO NOT provide medical/legal advice (route to HLT/OLS Phase 2)
- DO NOT generate inappropriate content (under-13 strict mode)

Now respond:
`;
}
```

---

## 6. MEMORY UPDATE LOGIC (post-interaction)

```typescript
async function updateMemoryAfterInteraction(
  userId: string,
  interaction: InteractionData
): Promise<void> {
  
  // 1. Append to conversation_history (Mongo)
  await mongo.collection('edu_ai_memory').updateOne(
    { user_id: userId },
    {
      $push: {
        conversation_history: {
          $each: [interaction],
          $slice: -1000   // Keep last 1000 interactions in main doc · older to archive
        }
      },
      $set: { last_interaction_at: new Date() },
      $inc: { total_interactions: 1 }
    },
    { upsert: true }
  );
  
  // 2. Detect weak areas from this interaction
  const weaknessSignals = detectWeaknessSignals(interaction);
  if (weaknessSignals.length > 0) {
    await updateWeaknessAreas(userId, weaknessSignals);
  }
  
  // 3. Detect strength areas
  const strengthSignals = detectStrengthSignals(interaction);
  if (strengthSignals.length > 0) {
    await updateStrengthAreas(userId, strengthSignals);
  }
  
  // 4. Update learning style observations
  await updateLearningStyleObservations(userId, interaction);
  
  // 5. Generate vector embedding · save to Vector DB
  const embedding = await generateEmbedding(interaction.query + ' ' + interaction.response);
  await vectorDB.upsert({
    id: `${userId}_${interaction.interaction_id}`,
    values: embedding,
    metadata: { user_id: userId, ...buildMetadata(interaction) }
  });
  
  // 6. Update Postgres ref table (denormalized stats)
  await prisma.eduAiMemoryRef.upsert({
    where: { user_id_course_id: { user_id: userId, course_id: interaction.course_id } },
    update: {
      total_interactions: { increment: 1 },
      last_interaction_at: new Date(),
      // Updated nightly via cron · NOT every interaction (perf)
    },
    create: {
      user_id: userId,
      course_id: interaction.course_id,
      mongo_doc_id: '<mongo_id>',
      total_interactions: 1,
      last_interaction_at: new Date()
    }
  });
  
  // 7. Update Redis short-term cache
  await redis.hset(
    `student:${userId}:short_term`,
    'last_interaction',
    JSON.stringify({
      query: interaction.query,
      mode: interaction.mode,
      timestamp: new Date(),
      topic: interaction.topic
    })
  );
  await redis.expire(`student:${userId}:short_term`, 3600);  // 1 hour TTL
  
  // 8. Trigger nightly aggregation if needed (Bull queue)
  if (interaction.confidence < 0.5 || weaknessSignals.length > 0) {
    await bullQueue.add('aggregate-student-stats', { user_id: userId });
  }
}
```

---

## 7. WEAKNESS DETECTION LOGIC

```typescript
function detectWeaknessSignals(interaction: InteractionData): WeaknessSignal[] {
  const signals: WeaknessSignal[] = [];
  
  // Signal 1 · Low AI confidence on response
  if (interaction.confidence_score < 0.6) {
    signals.push({
      topic: interaction.topic_detected,
      reason: 'ai_low_confidence',
      severity: 'medium'
    });
  }
  
  // Signal 2 · Student followup with confusion words
  const confusionPatterns = ['samajh nahi aaya', 'confused', 'doesn\'t make sense', 'still don\'t get'];
  if (confusionPatterns.some(p => interaction.query.toLowerCase().includes(p))) {
    signals.push({
      topic: interaction.topic_detected,
      reason: 'student_confusion',
      severity: 'high'
    });
  }
  
  // Signal 3 · Multiple ELI5 requests on same topic
  if (interaction.mode === 'eli5' && countRecentEli5(interaction.user_id, interaction.topic_detected) >= 2) {
    signals.push({
      topic: interaction.topic_detected,
      reason: 'repeated_eli5',
      severity: 'high'
    });
  }
  
  // Signal 4 · Student gave thumbs_down
  if (interaction.user_feedback === 'thumbs_down') {
    signals.push({
      topic: interaction.topic_detected,
      reason: 'negative_feedback',
      severity: 'medium'
    });
  }
  
  // Signal 5 · Quiz failure on related topic
  // (handled by quiz module · cross-references here)
  
  return signals;
}
```

---

## 8. PERSONALIZATION OUTPUTS

### Per-Student Personalization Profile (cached)
```typescript
{
  user_id: UUID,
  
  // For UI rendering
  preferred_explanation_mode: 'eli5_first' | 'standard' | 'detailed',
  ui_complexity_preference: 'minimal' | 'standard' | 'rich',
  
  // For AI prompts
  ai_persona_adjustment: {
    encouragement_level: 'high' | 'medium' | 'low',
    technical_depth: 'simple' | 'standard' | 'advanced',
    cultural_context: 'pakistani' | 'global' | 'mixed',
    pace: 'fast' | 'medium' | 'slow'
  },
  
  // For recommendations
  recommendation_priorities: [
    { type: 'weak_area_practice', weight: 0.4 },
    { type: 'next_lesson', weight: 0.3 },
    { type: 'related_topic', weight: 0.2 },
    { type: 'review_old', weight: 0.1 }
  ],
  
  // For motivation
  motivation_pattern: 'achiever' | 'completionist' | 'curious_explorer' | 'practical',
  
  generated_at: Date,
  expires_at: Date  // Refresh every 24h
}
```

---

## 9. RECOMMENDATION ENGINE

```typescript
async function generateRecommendations(
  userId: string, 
  count: number = 5
): Promise<Recommendation[]> {
  
  const memory = await loadFullMemory(userId);
  const profile = await getPersonalizationProfile(userId);
  
  const candidates: ScoredRecommendation[] = [];
  
  // Source 1 · Weak area practice (highest priority)
  for (const weakness of memory.weakness_areas) {
    if (weakness.improvement_trend !== 'declining' && weakness.recommended_actions.length > 0) {
      candidates.push({
        type: 'weak_area_practice',
        topic: weakness.topic,
        score: 0.4 * (1 - weakness.current_confidence),
        reason: `You've been working on ${weakness.topic} · let's strengthen it together`
      });
    }
  }
  
  // Source 2 · Next lesson in current course
  const activeEnrollments = await getActiveEnrollments(userId);
  for (const enrollment of activeEnrollments) {
    const nextLesson = await getNextLesson(enrollment);
    if (nextLesson) {
      candidates.push({
        type: 'next_lesson',
        topic: nextLesson.title,
        score: 0.3 * enrollment.progress_percent / 100,
        reason: `Continue your ${enrollment.course_title} · only ${nextLesson.duration} min`
      });
    }
  }
  
  // Source 3 · Related topics (semantic similarity)
  const recentTopics = memory.conversation_history.slice(-10).map(c => c.query_topic_detected);
  const relatedTopics = await findSemanticallyRelated(recentTopics, userId);
  for (const topic of relatedTopics.slice(0, 3)) {
    candidates.push({
      type: 'related_topic',
      topic: topic.name,
      score: 0.2 * topic.similarity,
      reason: `Connects to what you've been learning`
    });
  }
  
  // Source 4 · Spaced review (forgetting curve)
  const reviewCandidates = await getSpacedReviewCandidates(userId);
  for (const review of reviewCandidates.slice(0, 2)) {
    candidates.push({
      type: 'review_old',
      topic: review.topic,
      score: 0.1 * review.urgency,
      reason: `Quick review · keep it sharp`
    });
  }
  
  // Sort by personalized score (apply profile weights)
  candidates.sort((a, b) => {
    const aWeight = profile.recommendation_priorities.find(p => p.type === a.type)?.weight || 0;
    const bWeight = profile.recommendation_priorities.find(p => p.type === b.type)?.weight || 0;
    return (b.score * bWeight) - (a.score * aWeight);
  });
  
  return candidates.slice(0, count);
}
```

---

## 10. GOVERNANCE + SAFETY

### Privacy Locks (LOCKED)
```
Memory Storage Rules:
✅ Consent required for memory storage (default ON · opt-out available)
✅ Under-13 students: guardian consent required
✅ Student can request memory export anytime (right to access)
✅ Student can request memory deletion (right to deletion)
✅ Sensitive PII NOT stored in memory (CNIC · address · password)
✅ AI conversations encrypted at rest
✅ Memory access logged (audit hash chain)
✅ Memory NEVER shared between users
✅ Memory NEVER used for AI model training without explicit consent
```

### Guardian Visibility (under-13)
```
Guardian sees (default):
✅ Total interactions count
✅ Weak areas summary
✅ Strength areas summary
✅ STL discipline summary
✅ Engagement patterns
✅ Burnout risk score
✅ Flagged interactions

Guardian does NOT see (privacy):
❌ Verbatim conversation history (unless flagged)
❌ Specific quiz answers
❌ Personal struggles expressed in chat
❌ AI personalization profile details
```

### Memory Lifecycle Rules
```
Active student (interaction within 30 days):
- Full memory retained
- Real-time updates

Inactive student (30-90 days):
- Memory retained but compressed
- Vector embeddings summarized

Dormant student (90+ days):
- Migration to cold storage
- Compressed summary kept in primary
- Full restoration on return

Deleted account (per right to deletion):
- Memory soft-deleted (audit retention 7-year)
- Vector embeddings purged within 30 days
- Postgres ref table soft-deleted
- Audit log entry preserved
```

### Anti-Manipulation
```
Prompt injection in queries → flagged · audit · STL -5 if repeat
Attempt to override AI personality → 403 + governance review
Excessive memory queries (gaming recommendation system) → rate limit + flag
Memory tampering attempts → audit log + DMO investigation
```

---

## 11. PERFORMANCE TARGETS

| Operation | p95 |
|-----------|:---:|
| Short-term memory load (Redis) | < 10ms |
| Medium-term memory load (Mongo) | < 100ms |
| Vector retrieval (Phase 2 · 5 results) | < 200ms |
| Full context build (all 3 tiers) | < 500ms |
| Memory update (post-interaction) | < 200ms (async OK) |
| Weakness detection | < 50ms |
| Recommendation generation | < 1s |

### Scaling Strategy
- **Phase 2 (1K-10K students):** Single MongoDB · pgvector for embeddings
- **Phase 3 (10K-100K):** MongoDB sharded · Pinecone vector DB · Redis cluster
- **Phase 3+ (100K+):** Geo-distributed memory · async writes · eventual consistency

---

## 12. INTEGRATIONS

### With Existing AI Memory build (tasks #176-178)
- Reuses Redis + MongoDB patterns from earlier work
- Extends with EDU-specific schemas (above)
- Integrates with Multi-AI Box transparency (task #189)

### With AI Teacher Canonical (Priority 4 · pending)
- AI Teacher consumes context from this memory engine
- Memory updates flow back from Teacher interactions

### With Quiz Engine (Priority 5 · pending)
- Quiz results update weakness/strength areas
- Adaptive difficulty uses memory profile

### With STL System (per Master Mission Lock)
- Discipline metrics flow into STL formula
- STL changes trigger memory profile updates

### With Governance / DMO
- Flagged interactions → DMO review queue
- Guardian alerts → Education Operations
- Memory deletion requests → DMO + audit

---

## 13. TESTING REQUIREMENTS

### Unit Tests
- Weakness detection signals (5 patterns)
- Strength detection signals
- Recommendation scoring logic
- Memory lifecycle transitions
- Privacy enforcement (consent · age · deletion)

### Integration Tests
- Full memory update after interaction (Redis + Mongo + Vector + Postgres)
- Memory retrieval with vector search
- Recommendation generation end-to-end
- Cross-session continuity

### Quality Tests
- Memory accuracy (manual review of 100 sessions)
- Recommendation relevance (student survey · 80%+ helpful target)
- Personalization detection accuracy (75%+ correct learning style)

### Privacy Tests
- Memory export (right to access)
- Memory deletion (right to deletion · verify all stores)
- Guardian visibility filtering (under-13)
- Prompt injection detection
- Cross-user isolation (no leakage)

---

## 🔗 BINDING REFERENCES

- `EDU-EDUCATION-UNIFIED.md` v1.1
- `01-EDU-LMS-CORE-PRISMA-SCHEMA.md` v1.0 (edu_ai_memory_ref Postgres table)
- `01-AUTH-AI-TEACHER-API.md` v1.0 (AI APIs that use this memory)
- `01-STUDENT-DASHBOARD-AI-TEACHER-UIUX.md` v1.0 (UI displays memory continuity)
- `EHB-MASTER-MISSION-LOCK-V1.md` v1.0 (centralized AI Core · AI Ocean concept)
- Existing AI Memory build (tasks #176-178 · Redis + Mongo + fallback)
- Existing Education AI build (tasks #188-218)
- `EDUCATION-AI-QUALITY.md` (quality dashboard integration)

---

## 📝 CHANGELOG

- **v1.0 · 2026-05-08 (Phase F.4 · EDU AI Module 1 · Education execution Priority 6)** — Created. Comprehensive Learning Memory + Personalization architecture · 13 sections covering 3-tier memory (Redis short-term · Mongo medium-term · Vector long-term) · MongoDB schema (10 sub-objects · 70+ fields) · vector search retrieval · AI context injection prompt template · weakness detection (5 signal types) · personalization profile · recommendation engine (4 sources · weighted scoring) · governance + privacy locks · memory lifecycle (active/inactive/dormant/deleted) · performance targets · scaling strategy · integrations (existing AI Memory · AI Teacher · Quiz · STL · Governance) · testing.

---

*EDU AI 01 · Learning Memory + Personalization · v1.0 LOCKED 2026-05-08 · "Memory is what makes AI feel human · 3-tier architecture · production-ready · privacy-protected."*
