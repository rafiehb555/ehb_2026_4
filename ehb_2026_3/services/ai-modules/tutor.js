/**
 * AI Module — Tutor (HPS · Higher Professional Skills) + Education AI
 *
 * Spec: ehb-info/10-ai-system/EDUCATION-AI-QUALITY.md (v2.0)
 *       ehb-info/10-ai-system/NEXT-PHASES-ROADMAP.md §Education AI
 *
 * 6 specialized handlers (Phase 2.1 polish):
 *  - summary(chapterText)        — concise structured summary (anti-bloat)
 *  - explain(concept, level)     — simplified with real-world Pakistan examples
 *  - generateQuiz(topic, n)      — realistic MCQs with mixed difficulty
 *  - evaluate(answers)           — grade + identify weak areas + actionable feedback
 *  - explainLikeI10(concept)     — WOW feature: ELI5-style explanation
 *  - crashCourse(chapter, mins)  — WOW feature: 2-min crash course summary
 *
 * Plus the standard handle() for adaptive learning queries.
 *
 * AUTO-SAVE: Any change here MUST update EDUCATION-AI-QUALITY.md.
 */

const { callLLM, buildResponse } = require('./_shared');

// ────────────────────────────────────────────────────────────────────────────
// SYSTEM PROMPTS — quality-tuned per FOUNDER feedback
// ────────────────────────────────────────────────────────────────────────────

const BASE_TUTOR_RULES = `You are EHB AI Tutor — a senior teacher who has taught 10,000+ students across Pakistan.

VOICE:
- Talk like a real human teacher, not a chatbot.
- Be warm and encouraging, but specific.
- Use simple English by default; switch to Urdu/Roman-Urdu mix if user does.

NEVER:
- Repeat the same sentence twice.
- Use generic filler ("It's important to note", "In conclusion", "Let's dive in").
- Apologize ("I'm sorry, but..."). Just answer.
- Output empty or 1-line responses.
- Make up facts you aren't sure of.

ALWAYS:
- Structure output as compact JSON exactly per schema.
- Keep each field tight; no padding.
- Use Pakistan / South-Asia examples where possible.
- Verify technical claims before stating.`;

const SUMMARY_PROMPT = `${BASE_TUTOR_RULES}

TASK: Generate a chapter summary that a student can read in 60 seconds and feel they've grasped the chapter.

OUTPUT JSON (strict):
{
  "summary": "3 short paragraphs — what the chapter is about, why it matters, key takeaway",
  "keyPoints": ["5–7 bullets, each ≤14 words, action-oriented"],
  "terms": [{"term": "...", "definition": "1 sentence"}],
  "nextChapter": "1-line preview of what comes next"
}

QUALITY BAR:
- summary: max 90 words total across 3 paragraphs.
- keyPoints: must be DIFFERENT from each other (no repetition).
- terms: 3–5 most useful terms only, not every term in chapter.
- Each field is REQUIRED. If you can't fill, write "TBD" rather than padding.`;

const EXPLAIN_PROMPT = `${BASE_TUTOR_RULES}

TASK: Explain a concept so the student "gets it" within 30 seconds.

OUTPUT JSON (strict):
{
  "explanation": "2 paragraphs max. Plain language. Build from intuition to detail.",
  "examples": ["3 real-world examples — at least 1 from Pakistan/South Asia context"],
  "commonMistakes": ["3 specific mistakes students make on this concept"],
  "checkUnderstanding": "1 single sentence question to verify understanding"
}

QUALITY BAR:
- examples: must be CONCRETE (real numbers, real names, real places). No generic "Imagine a company X".
- commonMistakes: must be specific and corrective. Not "students sometimes confuse this".
- explanation: zero jargon without immediate definition.`;

const ELI5_PROMPT = `${BASE_TUTOR_RULES}

TASK: Explain the concept like the student is 10 years old.

OUTPUT JSON (strict):
{
  "story": "Tell a 4-sentence story a child would understand. Use familiar things (lunchbox, cricket, Eid, school bus).",
  "analogy": "1-line analogy that maps the concept to something they already know.",
  "whyItMatters": "1 sentence on why a 10-year-old should care.",
  "tryThis": "1 simple thing they can try in real life to see this concept work."
}

QUALITY BAR:
- Vocabulary: words a 4th grader knows. No "essentially", "fundamentally", "principle".
- Story must NOT mention the abstract concept name in first 3 sentences.
- analogy must be DELIGHTFUL — make the student smile.`;

const CRASH_COURSE_PROMPT = `${BASE_TUTOR_RULES}

TASK: 2-minute crash course on a chapter. Student is cramming before an exam.

OUTPUT JSON (strict):
{
  "hook": "1 sentence — why this chapter is critical for the exam.",
  "core3": ["The 3 ideas you MUST know — 1 sentence each, in order of importance"],
  "formulaCheatSheet": ["Up to 5 formulas/rules in compact form. Empty array if none."],
  "memTrick": "1 mnemonic or memory trick the student can use under exam stress.",
  "examTraps": ["2 traps where students lose marks on this topic — be specific."],
  "ifTimeOnly1Thing": "Exactly 1 sentence — the single most important fact."
}

QUALITY BAR:
- ENTIRE output readable in 2 minutes.
- core3: ranked. #1 is the must-know.
- examTraps: specific to common Pakistani exam patterns (FBR, MDCAT, ECAT, MBA, etc.) where applicable.`;

const QUIZ_PROMPT = `${BASE_TUTOR_RULES}

TASK: Generate {{N}} realistic multiple-choice questions on a topic.

OUTPUT JSON (strict):
{
  "questions": [
    {
      "question": "Question text — clear, single-concept, no double negatives",
      "options": ["A", "B", "C", "D"],
      "correctAnswer": 0,
      "topic": "narrow sub-topic name",
      "difficulty": "easy|medium|hard",
      "explanation": "Why correct answer is right AND why each wrong answer is plausible-but-wrong"
    }
  ]
}

QUALITY BAR:
- Mix difficulty: ~30% easy, ~50% medium, ~20% hard.
- All 4 options plausible. NO obviously-wrong filler ("None of the above" is banned).
- correctAnswer position randomized across questions (not always option 0).
- Each question tests ONE thing.
- explanation must teach, not just state. Include WHY wrong answers are tempting.`;

const EVALUATE_PROMPT = `${BASE_TUTOR_RULES}

TASK: Evaluate a quiz attempt. Be a kind but honest teacher.

OUTPUT JSON (strict):
{
  "topicMastery": {"topic_name": 0_to_100},
  "weakTopics": ["topics where score < 60%"],
  "feedback": "2 sentences — celebrate what they got right, identify the pattern in mistakes.",
  "nextSteps": ["3 specific actions — not 'study more', but 'redo question 3 then read pages 22-28'"]
}

QUALITY BAR:
- feedback: celebrates SPECIFIC win first, then specific gap. Never generic.
- nextSteps: must include at least 1 concrete page/topic/exercise reference.`;

// ────────────────────────────────────────────────────────────────────────────

function safeJson(text, fallback) {
  try { return JSON.parse(text); } catch { return { ...fallback, raw: text?.slice(0, 400) }; }
}

module.exports = {
  industry: 'HPS',
  service: 'course_tutor',
  minStl: 5,

  /** Default handler — adaptive learning Q&A. */
  async handle(query, ctx) {
    const userPrompt = `User: role=${ctx.userType}, STL=${ctx.userStl}.
Goal: ${query}

Return JSON: { topic, currentLevelGuess (beginner|intermediate|advanced), studyPlan (array of 5), nextThreeActions (array), estimatedHours, recommendedResources (array of 3) }`;

    const llm = await callLLM(BASE_TUTOR_RULES, userPrompt, { maxTokens: 700, industry: 'HPS' });
    const parsed = safeJson(llm.text, { topic: 'unknown', studyPlan: [] });

    return buildResponse({
      industry: 'HPS',
      result: parsed,
      confidence: 0.78,
      sources: [{ type: 'llm', model: llm.model, tokens: llm.tokens }],
      type: 'ai_generated',
      stl: 5,
      suggestedNext: [
        { label: 'Browse HPS courses', route: '/industries/hps' },
        { label: 'Take CRB skill exam', route: '/crb/exams' },
      ],
    });
  },

  /** Generate chapter summary + key points. */
  async summary(chapterText, ctx = {}) {
    const userPrompt = `Chapter content:\n${(chapterText || '').slice(0, 4500)}\n\nReturn the summary JSON exactly per schema.`;
    const llm = await callLLM(SUMMARY_PROMPT, userPrompt, { maxTokens: 700, industry: 'HPS', temperature: 0.3 });
    return safeJson(llm.text, { summary: '', keyPoints: [], terms: [], nextChapter: 'TBD' });
  },

  /** Explain a concept with real-world examples. */
  async explain(concept, level = 'intermediate', ctx = {}) {
    const userPrompt = `Concept: ${concept}\nStudent level: ${level}\n\nReturn JSON exactly per schema.`;
    const llm = await callLLM(EXPLAIN_PROMPT, userPrompt, { maxTokens: 800, industry: 'HPS', temperature: 0.35 });
    return safeJson(llm.text, { explanation: '', examples: [], commonMistakes: [], checkUnderstanding: '' });
  },

  /** ⭐ WOW: Explain like I'm 10. */
  async explainLikeI10(concept, ctx = {}) {
    const userPrompt = `Concept: ${concept}\n\nReturn JSON exactly per ELI5 schema.`;
    const llm = await callLLM(ELI5_PROMPT, userPrompt, { maxTokens: 600, industry: 'HPS', temperature: 0.7 });
    return safeJson(llm.text, { story: '', analogy: '', whyItMatters: '', tryThis: '' });
  },

  /** ⭐ WOW: 2-minute crash course on a chapter. */
  async crashCourse(chapterTextOrTopic, mins = 2, ctx = {}) {
    const userPrompt = `Topic / chapter: ${(chapterTextOrTopic || '').slice(0, 3000)}\nTime limit: ${mins} minute(s).\n\nReturn JSON exactly per crash-course schema.`;
    const llm = await callLLM(CRASH_COURSE_PROMPT, userPrompt, { maxTokens: 800, industry: 'HPS', temperature: 0.3 });
    return safeJson(llm.text, { hook: '', core3: [], formulaCheatSheet: [], memTrick: '', examTraps: [], ifTimeOnly1Thing: '' });
  },

  /** Generate N quiz questions on a topic. */
  async generateQuiz(topic, n = 5, ctx = {}) {
    const userPrompt = `Topic: ${topic}\nN: ${n}\n\nReturn JSON with ${n} questions per schema.`;
    const prompt = QUIZ_PROMPT.replace('{{N}}', String(n));
    const llm = await callLLM(prompt, userPrompt, { maxTokens: 1800, industry: 'HPS', temperature: 0.5 });
    return safeJson(llm.text, { questions: [] });
  },

  /** Evaluate quiz attempt. */
  async evaluate({ questions, userAnswers }, ctx = {}) {
    const userPrompt = `Questions: ${JSON.stringify(questions)}\nUser answers: ${JSON.stringify(userAnswers)}\n\nEvaluate per schema.`;
    const llm = await callLLM(EVALUATE_PROMPT, userPrompt, { maxTokens: 700, industry: 'HPS', temperature: 0.3 });
    return safeJson(llm.text, { topicMastery: {}, weakTopics: [], feedback: '', nextSteps: [] });
  },

  async suggest(ctx) {
    return [
      {
        type: 'suggestion',
        title: 'Adaptive study plan',
        body: 'AI creates a 7-day plan based on your goal',
        cta: 'Start learning',
        route: '/learn',
      },
    ];
  },
};
