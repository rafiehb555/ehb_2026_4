/**
 * EHB Dev AI — Side Panel Context
 *
 * Globally controls the right-side AI panel from anywhere in the app.
 * 3 states: closed · mini · full
 *
 * Spec: ehb-info/10-ai-system/PRODUCTION-BLUEPRINT.md
 */
'use client';

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';

export type DevAiPanelMode = 'closed' | 'mini' | 'full';

export interface DevAiMessage {
  role: 'user' | 'ai';
  content: string;
  ts: number;
  module?: string;
}

export interface DevAiQuestion {
  id: string;
  text: string;
  options: { label: string; value: string; route?: string }[];
}

export interface DevAiAskContext {
  stlFilter?: number[] | null; // null = all
  intents?: string[] | null;   // null = all
}

interface DevAiPanelState {
  mode: DevAiPanelMode;
  messages: DevAiMessage[];
  pendingQuestion: DevAiQuestion | null;
  thinking: boolean;
  voiceOutput: boolean;
  liveCanvas: boolean;
  activeModule: string | null;
  profile: UserProfile;
  open: () => void;
  minimize: () => void;
  close: () => void;
  ask: (text: string, ctx?: DevAiAskContext) => void;
  answerQuestion: (option: { label: string; value: string; route?: string }) => void;
  clearChat: () => void;
  toggleVoiceOutput: () => void;
  toggleLiveCanvas: () => void;
  setActiveModuleManually: (m: string | null) => void;
}

const Ctx = createContext<DevAiPanelState | null>(null);

/* ---------------------------- intent detection ---------------------------- */

const MODULE_RULES: Array<{ key: string; label: string; regex: RegExp; route: string }> = [
  // WMS — health/medicine: doctor + symptoms + medicine names + diseases + body parts
  { key: 'wms', label: 'Health & Diagnosis', regex: /\b(doctor|health|bukhar|fever|pain|medicine|hospital|symptom|clinic|pharmacy|dawa|tabiyat|sugar|diabetes|bp|blood|pressure|dard|cancer|asthma|tablet|capsule|panadol|paracetamol|disprin|saridon|ponstan|brufen|augmentin|antibiotic|insulin|diet|nutrition|allergy|skin|heart|liver|kidney|stomach|chest|cough|cold|flu|injection|vaccine|surgery|operation|nurse|hakeem|tibb|homeopathy|sehat|bemari|ilaaj)\b/i, route: '/industries/wms' },
  // OLS — legal/lawyer
  { key: 'ols', label: 'Legal & Lawyer', regex: /\b(lawyer|legal|fbr|tax|court|notice|contract|case|sue|kanoon|wakil|hukum|advocate|nikah|talaq|divorce|property|will|inheritance|fraud|police|fir|jurmana|fine|sazaa|insaaf|aadalat|judge|jaali|forgery)\b/i, route: '/industries/ols' },
  // HPS — education/tutor
  { key: 'hps', label: 'Education & Tutor', regex: /\b(tutor|study|learn|exam|class|education|teacher|maths|physics|chemistry|biology|english|urdu|computer|coding|programming|quiz|sabaq|parhai|ustad|matric|fsc|inter|university|college|admission|test|mcqs|cbse|gcse|olevel|alevel|matric|metric|board)\b/i, route: '/industries/hps' },
  // JPS — career/resume/jobs
  { key: 'jps', label: 'Career & Resume', regex: /\b(resume|cv|job|career|interview|hire|salary|naukri|kaam|employ|recruit|linkedin|skills|portfolio|fresh|graduate|internship|profession|trade|freelance)\b/i, route: '/jps' },
  // GSM — business/sales/products/buy
  { key: 'gsm', label: 'Business & Sales', regex: /\b(business|shop|sales|marketing|scaling|store|customer|karyana|dukan|kaarobar|buy|kharid|kharidna|order|product|item|grocery|food|cocacola|coca|pepsi|sprite|chips|biscuit|milk|sugar|dairy|fruit|vegetable|cooking|brand|listing|seller|gosellr)\b/i, route: '/gosellr' },
  // FRX — franchise/investment
  { key: 'frx', label: 'Franchise & ROI', regex: /\b(franchise|sub\s*l\d|territory|invest|roi|return|tier|investor|partnership|stake|equity|seat|sahmi|business\s+partner|country\s+franchise|master\s+franchise)\b/i, route: '/franchise' },
];

// User profile — mock for now, will pull from /api/users/me in Phase 3
export interface UserProfile {
  name: string;
  age: number;
  city: string;
  stlLevel: number;
  aiLevel: number;
  conditions: string[];
  currentMeds: string[];
  recentDoctors: { name: string; spec: string; lastVisit: string }[];
  lastTests: { name: string; date: string; result: string }[];
  allergies: string[];
}

export const MOCK_PROFILE: UserProfile = {
  name: 'Muhammad Rafi',
  age: 38,
  city: 'Lahore',
  stlLevel: 8,
  aiLevel: 0,
  conditions: ['Type-2 diabetes (since 2022)', 'Mild hypertension'],
  currentMeds: ['Glucophage 500mg · 2x/day', 'Amlodipine 5mg · 1x/day'],
  recentDoctors: [
    { name: 'Dr. Ahmed Khan', spec: 'Endocrinologist', lastVisit: '2 weeks ago' },
    { name: 'Dr. Sara Iqbal',  spec: 'General physician', lastVisit: '1 month ago' },
  ],
  lastTests: [
    { name: 'HbA1c',           date: '15 Apr 2026', result: '7.8% (target <7%)' },
    { name: 'Fasting glucose', date: '15 Apr 2026', result: '142 mg/dL' },
    { name: 'Blood pressure',  date: '20 Apr 2026', result: '138/88 mmHg' },
  ],
  allergies: ['Sulfa drugs'],
};

interface Intent {
  module: string | null;
  label: string | null;
  route: string | null;
  confidence: number;
  clarification: DevAiQuestion | null;
}

function detectIntent(text: string): Intent {
  const matches = MODULE_RULES.filter((r) => r.regex.test(text));

  if (matches.length === 1) {
    const m = matches[0];
    return { module: m.key, label: m.label, route: m.route, confidence: 0.92, clarification: null };
  }

  if (matches.length > 1) {
    return {
      module: null,
      label: null,
      route: null,
      confidence: 0.45,
      clarification: {
        id: 'multi-match',
        text: 'Aapka sawaal kayi areas se related lag raha hai. Kis main madad chahte ho?',
        options: matches.map((m) => ({ label: m.label, value: m.key, route: m.route })),
      },
    };
  }

  // No clear match → broad clarification
  return {
    module: null,
    label: null,
    route: null,
    confidence: 0.3,
    clarification: {
      id: 'unknown',
      text: 'Mujhe is sawaal ka context theek se nahi mila. Kis area se related hai?',
      options: MODULE_RULES.map((m) => ({ label: m.label, value: m.key, route: m.route })),
    },
  };
}

function buildResponse(label: string, query: string): string {
  return `Bilkul. Maine "${query}" ke liye ${label} module open kar diya hai right side per. Yahan aap detail mein dekho — agar koi specific sawaal ho to mujhse poocho.`;
}

/* ------------------------------- provider -------------------------------- */

export function DevAiPanelProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<DevAiPanelMode>('closed');
  const [messages, setMessages] = useState<DevAiMessage[]>([]);
  const [pendingQuestion, setPendingQuestion] = useState<DevAiQuestion | null>(null);
  const [thinking, setThinking] = useState(false);
  const [voiceOutput, setVoiceOutput] = useState(false);
  const [liveCanvas, setLiveCanvas] = useState(false);
  const [activeModule, setActiveModule] = useState<string | null>(null);

  const toggleVoiceOutput = useCallback(() => setVoiceOutput((v) => !v), []);
  const toggleLiveCanvas = useCallback(() => setLiveCanvas((v) => !v), []);
  const setActiveModuleManually = useCallback((m: string | null) => setActiveModule(m), []);

  // TTS — speak the latest AI message when voiceOutput is ON
  useEffect(() => {
    if (!voiceOutput || messages.length === 0) return;
    const last = messages[messages.length - 1];
    if (last.role !== 'ai') return;
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(last.content);
      utter.lang = 'en-US';
      utter.rate = 1.05;
      utter.pitch = 1;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      // ignore
    }
    return () => {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, [messages, voiceOutput]);

  // Track active module from AI messages → drive the live canvas
  useEffect(() => {
    const lastAi = messages.slice().reverse().find((m) => m.role === 'ai' && m.module);
    if (lastAi?.module) setActiveModule(lastAi.module);
  }, [messages]);

  const open = useCallback(() => setMode('full'), []);
  const minimize = useCallback(() => setMode('mini'), []);
  const close = useCallback(() => setMode('closed'), []);
  const clearChat = useCallback(() => {
    setMessages([]);
    setPendingQuestion(null);
  }, []);

  // Multi-step follow-up question chain by module
  const FOLLOW_UPS: Record<string, DevAiQuestion[]> = {
    wms: [
      {
        id: 'wms-symptom',
        text: `Aapki profile mein ${MOCK_PROFILE.conditions[0] || 'koi condition'} note hai. Aaj kya issue hai?`,
        options: [
          { label: 'Sar dard / migraine', value: 'headache' },
          { label: 'Sugar high lag rahi', value: 'sugar' },
          { label: 'BP up/down', value: 'bp' },
          { label: 'Pet / digestive', value: 'stomach' },
          { label: 'Bukhar / general', value: 'fever' },
          { label: 'Doosra symptom', value: 'other' },
        ],
      },
      {
        id: 'wms-severity',
        text: 'Severity kitni hai? (1 = halka, 10 = bohat zyada)',
        options: [
          { label: '1–3 · Halka', value: 'mild' },
          { label: '4–6 · Medium', value: 'moderate' },
          { label: '7–10 · Bohat zyada', value: 'severe' },
        ],
      },
      {
        id: 'wms-extra',
        text: 'Koi aur symptom? (multiple choose kar sakte ho)',
        options: [
          { label: 'Bukhar', value: 'fever' },
          { label: 'Ulti / matli', value: 'nausea' },
          { label: 'Roshni se taklif', value: 'photophobia' },
          { label: 'Kuch nahi · sirf sar dard', value: 'none' },
        ],
      },
    ],
    ols: [
      {
        id: 'ols-type',
        text: 'Legal kis category mein?',
        options: [
          { label: 'FBR / Tax notice', value: 'tax' },
          { label: 'Family / divorce', value: 'family' },
          { label: 'Business / contract', value: 'business' },
          { label: 'Property / land', value: 'property' },
          { label: 'Criminal case', value: 'criminal' },
        ],
      },
      {
        id: 'ols-urgency',
        text: 'Kitni jaldi madad chahiye?',
        options: [
          { label: 'Aaj hi', value: 'today' },
          { label: 'Is hafta', value: 'week' },
          { label: 'Iss month', value: 'month' },
        ],
      },
    ],
    hps: [
      {
        id: 'hps-subject',
        text: 'Kis subject mein madad?',
        options: [
          { label: 'Math', value: 'math' },
          { label: 'Physics', value: 'physics' },
          { label: 'Chemistry', value: 'chemistry' },
          { label: 'English', value: 'english' },
          { label: 'Computer / programming', value: 'cs' },
          { label: 'Doosra', value: 'other' },
        ],
      },
      {
        id: 'hps-level',
        text: 'Level kya hai?',
        options: [
          { label: 'Class 9–10', value: 'matric' },
          { label: 'F.Sc / A-level', value: 'fsc' },
          { label: 'University', value: 'uni' },
          { label: 'Self-study', value: 'self' },
        ],
      },
    ],
  };

  const ask = useCallback(
    (text: string, ctx?: DevAiAskContext) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      // Append user message + open panel (NO redirect)
      const filterBadges: string[] = [];
      if (ctx?.stlFilter && ctx.stlFilter.length > 0) {
        filterBadges.push(`STL: L${ctx.stlFilter.join(', L')}`);
      }
      if (ctx?.intents && ctx.intents.length > 0) {
        filterBadges.push(`Intent: ${ctx.intents.join('+')}`);
      }
      const messageContent = filterBadges.length > 0
        ? `${trimmed}\n— ${filterBadges.join(' · ')}`
        : trimmed;

      setMessages((prev) => [...prev, { role: 'user', content: messageContent, ts: Date.now() }]);
      setMode('full');
      setPendingQuestion(null);
      setThinking(true);

      const intent = detectIntent(trimmed);

      window.setTimeout(() => {
        setThinking(false);

        if (intent.confidence >= 0.6 && intent.module && intent.label) {
          // High confidence — start follow-up chain (NO router.push)
          const followUps = FOLLOW_UPS[intent.module];
          const stlNote = ctx?.stlFilter && ctx.stlFilter.length > 0
            ? ` Sirf L${ctx.stlFilter.join(', L')} tier ke verified providers dikhain ge.`
            : '';
          const intentNote = ctx?.intents?.includes('find')
            ? ' Direct results de raha hun, fluff nahi.'
            : ctx?.intents?.includes('plan')
            ? ' Schedule canvas open kar deta hun.'
            : '';

          // Profile-aware ack for WMS (health) questions
          let profileNote = '';
          if (intent.module === 'wms' && MOCK_PROFILE.conditions.length > 0) {
            profileNote = ` Aapki profile dekh li — ${MOCK_PROFILE.conditions.join(', ')} hai · current meds: ${MOCK_PROFILE.currentMeds[0]}. Yeh sab consider karke jawab dunga.`;
          } else if (intent.module === 'ols' && ctx?.intents?.includes('find')) {
            profileNote = ` Aapka STL L${MOCK_PROFILE.stlLevel} hai · ${MOCK_PROFILE.city} ke verified lawyers shortlist karunga.`;
          } else if (intent.module === 'jps') {
            profileNote = ` Profile: ${MOCK_PROFILE.city} · age ${MOCK_PROFILE.age} · STL L${MOCK_PROFILE.stlLevel}.`;
          }

          const ackText = `Samjh gaya. Aap ${intent.label} ke baray mein pooch rahe ho.${stlNote}${intentNote}${profileNote} 2-3 chhoti baatein puchni hain behtar jawab ke liye.`;

          setMessages((prev) => [
            ...prev,
            {
              role: 'ai',
              content: ackText,
              ts: Date.now(),
              module: intent.module!,
            },
          ]);

          if (followUps && followUps.length > 0) {
            // Show first follow-up question
            window.setTimeout(() => setPendingQuestion(followUps[0]), 400);
          }
          // Else: no follow-up chain for this module, just acknowledge
        } else if (intent.clarification) {
          // Ambiguous — ask which area
          setMessages((prev) => [
            ...prev,
            {
              role: 'ai',
              content: intent.clarification!.text,
              ts: Date.now(),
            },
          ]);
          setPendingQuestion(intent.clarification);
        }
      }, 700);
    },
    [],
  );

  const answerQuestion = useCallback(
    (option: { label: string; value: string; route?: string }) => {
      setMessages((prev) => [...prev, { role: 'user', content: option.label, ts: Date.now() }]);
      const currentQ = pendingQuestion;
      setPendingQuestion(null);
      setThinking(true);

      window.setTimeout(() => {
        setThinking(false);

        // Find module from option value (for initial clarification) OR from last AI message
        const lastModule = messages.slice().reverse().find((m) => m.role === 'ai' && m.module)?.module || option.value;
        const followUps = lastModule ? FOLLOW_UPS[lastModule] : undefined;

        if (currentQ && followUps) {
          // Find next question in chain
          const idx = followUps.findIndex((q) => q.id === currentQ.id);
          const next = idx >= 0 && idx < followUps.length - 1 ? followUps[idx + 1] : null;

          if (next) {
            // Continue chain
            setMessages((prev) => [
              ...prev,
              {
                role: 'ai',
                content: 'Acha note kiya. Eik aur baat:',
                ts: Date.now(),
                module: lastModule,
              },
            ]);
            window.setTimeout(() => setPendingQuestion(next), 400);
            return;
          }

          // Chain done — generate final answer
          setMessages((prev) => [
            ...prev,
            {
              role: 'ai',
              content: `Shukriya. Aapki details ke base par mein ne right side mein analysis aur recommendations ready ki hain. Neeche scroll kar ke detail dekho — aur agar koi sawaal ho to mujhse pooch lo.`,
              ts: Date.now(),
              module: lastModule,
            },
          ]);
        } else if (option.value && FOLLOW_UPS[option.value]) {
          // First clarification (multi-match resolved) — start that module's follow-up chain
          setMessages((prev) => [
            ...prev,
            {
              role: 'ai',
              content: `Acha. Mujhe 2-3 chhoti details chahiye behtar jawab ke liye:`,
              ts: Date.now(),
              module: option.value,
            },
          ]);
          window.setTimeout(() => setPendingQuestion(FOLLOW_UPS[option.value][0]), 400);
        } else {
          // Default acknowledgment
          setMessages((prev) => [
            ...prev,
            {
              role: 'ai',
              content: `Note kar liya. ${option.label} ke baray mein detail panel mein dekh sakte ho.`,
              ts: Date.now(),
            },
          ]);
        }
      }, 500);
    },
    [pendingQuestion, messages],
  );

  // Keyboard shortcut: Escape minimizes the panel when full
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && mode === 'full') {
        minimize();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, minimize]);

  return (
    <Ctx.Provider
      value={{
        mode,
        messages,
        pendingQuestion,
        thinking,
        voiceOutput,
        liveCanvas,
        activeModule,
        profile: MOCK_PROFILE,
        open,
        minimize,
        close,
        ask,
        answerQuestion,
        clearChat,
        toggleVoiceOutput,
        toggleLiveCanvas,
        setActiveModuleManually,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useDevAiPanel(): DevAiPanelState {
  const ctx = useContext(Ctx);
  if (!ctx) {
    // Safe fallback — return no-op so importers don't crash if provider missing
    return {
      mode: 'closed',
      messages: [],
      pendingQuestion: null,
      thinking: false,
      voiceOutput: false,
      liveCanvas: false,
      activeModule: null,
      profile: MOCK_PROFILE,
      open: () => {},
      minimize: () => {},
      close: () => {},
      ask: () => {},
      answerQuestion: () => {},
      clearChat: () => {},
      toggleVoiceOutput: () => {},
      toggleLiveCanvas: () => {},
      setActiveModuleManually: () => {},
    };
  }
  return ctx;
}
