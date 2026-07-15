'use client';

/**
 * /register/v2 — Conversational Signup Flow
 *
 * Per File 2 §6.1 (Anonymous → Student onboarding) +
 *     Production Blueprint §0 (60-90 second time-to-value) +
 *     File 1 §10 (10 EHB User Types · Student baseline PSS L0/L1)
 *
 * Chat-style state machine:
 *   1. Welcome + language pick
 *   2. Name
 *   3. Phone + OTP
 *   4. Class/grade
 *   5. Preferred subject (optional)
 *   6. PSS L1 KYC offer (optional · skip OK V1)
 *   7. Profile created · land on /education/v2
 *
 * Time target: 60-90 seconds end-to-end.
 * Multilingual: UR · EN · Roman UR (founder lock)
 *
 * Production wiring (TODO):
 * - POST /api/auth/signup { name, phone, classGrade, language }
 * - POST /api/auth/otp-send { phone }
 * - POST /api/auth/otp-verify { phone, otp }
 * - PATCH /api/users/me { interests, kycSkipped }
 * - Voice input: navigator.mediaDevices.getUserMedia + Web Speech API
 */

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

// ─────────────────────────────────────────────────────────────────────────────
// TYPES + STEPS
// ─────────────────────────────────────────────────────────────────────────────

type Step =
  | 'welcome'
  | 'name'
  | 'phone'
  | 'otp'
  | 'class'
  | 'subject'
  | 'kyc-offer'
  | 'done';

type Language = 'ur' | 'en' | 'roman-ur';

interface Message {
  id: string;
  from: 'ai' | 'user';
  text: string;
  options?: { label: string; value: string }[];
  inputType?: 'text' | 'phone' | 'otp' | 'choice';
}

const CLASSES = [
  { id: 'g1', label: 'Class 1' }, { id: 'g2', label: 'Class 2' },
  { id: 'g3', label: 'Class 3' }, { id: 'g4', label: 'Class 4' },
  { id: 'g5', label: 'Class 5' }, { id: 'g6', label: 'Class 6' },
  { id: 'g7', label: 'Class 7' }, { id: 'g8', label: 'Class 8' },
  { id: 'g9', label: 'Class 9' }, { id: 'g10', label: 'Class 10' },
  { id: 'fsc', label: 'FSc / FA' }, { id: 'bachelor', label: 'Bachelor' },
];

const SUBJECTS = [
  { id: 'math', emoji: '🧮', label: 'Math' },
  { id: 'science', emoji: '🔬', label: 'Science' },
  { id: 'english', emoji: '📖', label: 'English' },
  { id: 'urdu', emoji: '📜', label: 'Urdu' },
  { id: 'islamiat', emoji: '🕌', label: 'Islamiat' },
  { id: 'pakstud', emoji: '🌍', label: 'Pak Studies' },
];

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function RegisterV2() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('welcome');
  const [language, setLanguage] = useState<Language>('roman-ur');
  const [profile, setProfile] = useState<{
    name?: string;
    phone?: string;
    classGrade?: string;
    subject?: string;
    kycSkipped?: boolean;
  }>({});
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const startTime = useRef(Date.now());

  // Auto-scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // ─── Step 0: Welcome ───
  useEffect(() => {
    if (messages.length === 0) {
      addAiMessage(
        'Salam · main EHB AI hu 🌊\n\nAap ka swagat hai. Sirf 60 seconds me account ban jayega. Aap ki preferred language?',
        [
          { label: 'English', value: 'en' },
          { label: 'اردو (Urdu)', value: 'ur' },
          { label: 'Roman Urdu', value: 'roman-ur' },
        ]
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function addAiMessage(text: string, options?: Message['options'], inputType?: Message['inputType']) {
    setIsThinking(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}-ai`,
          from: 'ai',
          text,
          options,
          inputType,
        },
      ]);
      setIsThinking(false);
    }, 600);
  }

  function addUserMessage(text: string) {
    setMessages((prev) => [
      ...prev,
      { id: `m-${Date.now()}-user`, from: 'user', text },
    ]);
  }

  // ─── Handle option click ───
  function handleOption(value: string) {
    const opt = messages[messages.length - 1].options?.find((o) => o.value === value);
    if (!opt) return;

    addUserMessage(opt.label);

    // State machine
    if (step === 'welcome') {
      setLanguage(value as Language);
      setStep('name');
      setTimeout(() => {
        addAiMessage(
          getText('askName', value as Language),
          undefined,
          'text'
        );
      }, 700);
    } else if (step === 'class') {
      setProfile((p) => ({ ...p, classGrade: value }));
      setStep('subject');
      setTimeout(() => {
        addAiMessage(
          getText('askSubject', language),
          SUBJECTS.map((s) => ({ label: `${s.emoji} ${s.label}`, value: s.id })).concat([
            { label: 'Skip · sab interest hain', value: 'skip' },
          ])
        );
      }, 700);
    } else if (step === 'subject') {
      setProfile((p) => ({ ...p, subject: value === 'skip' ? undefined : value }));
      setStep('kyc-offer');
      setTimeout(() => {
        addAiMessage(
          getText('kycOffer', language),
          [
            { label: 'Haan · ab karta hu', value: 'now' },
            { label: 'Skip · later', value: 'skip' },
          ]
        );
      }, 700);
    } else if (step === 'kyc-offer') {
      setProfile((p) => ({ ...p, kycSkipped: value === 'skip' }));
      setStep('done');
      setTimeout(() => {
        const totalSec = Math.round((Date.now() - startTime.current) / 1000);
        addAiMessage(
          `Bohot khoob! Aap ka account ready hai 🎉\n\nTotal time: ${totalSec} seconds\nPSS Level: L${profile.kycSkipped === false || value === 'now' ? '1' : '0'}\nDefault tier: Free (3 AI queries/day)\n\nAb seedha learning shuru karein:`,
          [{ label: '📚 Education AI khol kar shuru karen', value: 'go-edu' }]
        );
      }, 700);
    } else if (step === 'done') {
      router.push('/education/v2');
    }
  }

  // ─── Handle text input ───
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!inputValue.trim()) return;

    addUserMessage(inputValue);
    const value = inputValue.trim();
    setInputValue('');

    if (step === 'name') {
      setProfile((p) => ({ ...p, name: value }));
      setStep('phone');
      setTimeout(() => {
        addAiMessage(
          getText('greetingWithName', language).replace('{name}', value) + '\n\n' + getText('askPhone', language),
          undefined,
          'phone'
        );
      }, 700);
    } else if (step === 'phone') {
      setProfile((p) => ({ ...p, phone: value }));
      // Production: POST /api/auth/otp-send { phone: value }
      setOtpSent(true);
      setStep('otp');
      setTimeout(() => {
        addAiMessage(
          getText('otpSent', language) + ` (demo OTP: 1234)`,
          undefined,
          'otp'
        );
      }, 700);
    } else if (step === 'otp') {
      // Production: POST /api/auth/otp-verify { phone, otp: value }
      // Demo: any 4-digit accepts
      if (value.length === 4 && /^\d+$/.test(value)) {
        setStep('class');
        setTimeout(() => {
          addAiMessage(
            '✓ Verified · phone confirmed.\n\n' + getText('askClass', language),
            CLASSES.map((c) => ({ label: c.label, value: c.id }))
          );
        }, 700);
      } else {
        addAiMessage(getText('otpError', language));
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#0C0E1A] text-white flex flex-col">

      {/* HEADER */}
      <header className="border-b border-white/5 bg-[#13162A]/40 sticky top-0 z-40 backdrop-blur">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="text-white/60 hover:text-white text-sm flex items-center gap-2">
            ← Home
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7B6EF6] to-[#2BBFA0] flex items-center justify-center text-sm">
              🌊
            </div>
            <span className="font-semibold text-sm">EHB AI Signup</span>
          </div>
          <Link href="/login" className="text-xs text-white/60 hover:text-white">
            Already have account?
          </Link>
        </div>
      </header>

      {/* PROGRESS BAR */}
      <div className="bg-[#13162A]">
        <div className="max-w-3xl mx-auto px-4 py-2">
          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#7B6EF6] to-[#2BBFA0] transition-all"
              style={{ width: `${getProgressPct(step)}%` }}
            />
          </div>
          <div className="text-[10px] text-white/40 mt-1">
            Step {getStepNumber(step)} of 7 · ~{Math.max(0, 60 - Math.round((Date.now() - startTime.current) / 1000))}s left
          </div>
        </div>
      </div>

      {/* a11y · h1 sr-only · per Audit Fix #4 */}
      <h1 className="sr-only">Sign up to EHB AI</h1>

      {/* CHAT AREA */}
      <main id="main-content" className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 overflow-y-auto">
        <div className="space-y-4"
          role="log"
          aria-live="polite"
          aria-atomic="false"
          aria-label="Signup conversation"
        >
          {messages.map((m) => (
            <ChatBubble key={m.id} message={m} onOptionClick={handleOption} />
          ))}
          {isThinking && <ThinkingBubble />}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* INPUT AREA */}
      {(['name', 'phone', 'otp'] as Step[]).includes(step) && (
        <div className="border-t border-white/5 bg-[#13162A]/40 backdrop-blur sticky bottom-0">
          <form
            onSubmit={handleSubmit}
            className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-2"
          >
            <button
              type="button"
              className="p-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-white/5 transition focus:outline-none focus:ring-2 focus:ring-purple-500"
              title="Voice input"
              aria-label="Voice input · Roman Urdu or English"
            >
              <span className="text-xl">🎤</span>
            </button>
            <input
              type={step === 'phone' ? 'tel' : 'text'}
              inputMode={step === 'otp' ? 'numeric' : step === 'phone' ? 'tel' : 'text'}
              autoComplete={step === 'otp' ? 'one-time-code' : step === 'phone' ? 'tel' : 'name'}
              pattern={step === 'otp' ? '\\d{4}' : undefined}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={getInputPlaceholder(step, language)}
              autoFocus
              maxLength={step === 'otp' ? 4 : 64}
              aria-label={getInputPlaceholder(step, language)}
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/50 outline-none focus:border-[#7B6EF6]/50"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="px-5 py-2.5 rounded-lg bg-[#7B6EF6] hover:bg-[#9384FF] disabled:bg-white/5 disabled:text-white/30 disabled:cursor-not-allowed text-white font-medium text-sm transition"
            >
              Send →
            </button>
          </form>
        </div>
      )}

      {/* PRIVACY FOOTER */}
      <div className="border-t border-white/5 bg-[#0C0E1A] py-3 px-4">
        <div className="max-w-3xl mx-auto text-center text-[10px] text-white/30">
          🔒 PDP Bill compliant · aap ka data Pakistan me store hota hai · kabhi bhi delete kar sakte hain
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

function ChatBubble({ message, onOptionClick }: {
  message: Message;
  onOptionClick: (value: string) => void;
}) {
  const isAi = message.from === 'ai';
  return (
    <div className={`flex gap-3 ${isAi ? '' : 'flex-row-reverse'}`}>
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
          isAi
            ? 'bg-gradient-to-br from-[#7B6EF6] to-[#2BBFA0]'
            : 'bg-amber-500'
        }`}
      >
        <span className="text-sm">{isAi ? '🤖' : '👤'}</span>
      </div>
      <div className={`flex-1 ${isAi ? '' : 'text-right'}`}>
        <div
          className={`inline-block max-w-[80%] rounded-2xl px-4 py-2.5 ${
            isAi
              ? 'bg-[#13162A] border border-white/10 rounded-tl-none'
              : 'bg-[#7B6EF6] rounded-tr-none'
          }`}
        >
          <div className="text-sm leading-relaxed whitespace-pre-line">
            {message.text}
          </div>
        </div>
        {message.options && (
          <div className="mt-2 flex flex-wrap gap-2 justify-start">
            {message.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => onOptionClick(opt.value)}
                className="text-sm px-3 py-1.5 rounded-full bg-[#7B6EF6]/15 border border-[#7B6EF6]/30 text-[#B8AFFF] hover:bg-[#7B6EF6]/25 hover:border-[#7B6EF6]/60 transition"
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ThinkingBubble() {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7B6EF6] to-[#2BBFA0] flex items-center justify-center">
        <span className="text-sm">🤖</span>
      </div>
      <div className="bg-[#13162A] border border-white/10 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse" style={{ animationDelay: '0s' }} />
        <span className="w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse" style={{ animationDelay: '0.2s' }} />
        <span className="w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse" style={{ animationDelay: '0.4s' }} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────

function getProgressPct(step: Step): number {
  return {
    welcome: 10,
    name: 25,
    phone: 40,
    otp: 55,
    class: 70,
    subject: 80,
    'kyc-offer': 90,
    done: 100,
  }[step];
}

function getStepNumber(step: Step): number {
  return {
    welcome: 1,
    name: 2,
    phone: 3,
    otp: 4,
    class: 5,
    subject: 6,
    'kyc-offer': 7,
    done: 7,
  }[step];
}

function getInputPlaceholder(step: Step, language: Language): string {
  const placeholders: Record<Step, Record<Language, string>> = {
    welcome: { 'roman-ur': '', en: '', ur: '' },
    name: {
      'roman-ur': 'Aap ka naam type karein...',
      en: 'Type your name...',
      ur: 'اپنا نام لکھیں...',
    },
    phone: {
      'roman-ur': '03XX-XXXXXXX',
      en: '03XX-XXXXXXX',
      ur: '03XX-XXXXXXX',
    },
    otp: {
      'roman-ur': '4-digit OTP',
      en: '4-digit OTP',
      ur: 'OTP کوڈ',
    },
    class: { 'roman-ur': '', en: '', ur: '' },
    subject: { 'roman-ur': '', en: '', ur: '' },
    'kyc-offer': { 'roman-ur': '', en: '', ur: '' },
    done: { 'roman-ur': '', en: '', ur: '' },
  };
  return placeholders[step][language];
}

function getText(key: string, lang: Language): string {
  const translations: Record<string, Record<Language, string>> = {
    askName: {
      'roman-ur': 'Bohat khoob! Pehle aap ka naam batayein. (Yeh dashboard pe dikhega.)',
      en: 'Great! What is your name? (This will appear on your dashboard.)',
      ur: 'بہت خوب! پہلے اپنا نام بتائیں۔',
    },
    greetingWithName: {
      'roman-ur': 'Salam {name}! 👋',
      en: 'Hi {name}! 👋',
      ur: 'سلام {name}!',
    },
    askPhone: {
      'roman-ur': 'Apna phone number share karein · OTP send karenge JazzCash style.',
      en: 'Share your phone number · we will send an OTP.',
      ur: 'اپنا فون نمبر شیئر کریں۔',
    },
    otpSent: {
      'roman-ur': '✓ OTP send ho gaya · 4-digit code enter karein.',
      en: '✓ OTP sent · enter 4-digit code.',
      ur: '✓ OTP بھیج دیا گیا ہے۔',
    },
    otpError: {
      'roman-ur': 'Hmm · 4-digit OTP enter karein please.',
      en: 'Hmm · please enter a 4-digit OTP.',
      ur: '4 ہندسوں کا OTP درج کریں۔',
    },
    askClass: {
      'roman-ur': 'Aap konsi class me hain?',
      en: 'Which class are you in?',
      ur: 'آپ کس کلاس میں ہیں؟',
    },
    askSubject: {
      'roman-ur': 'Aap ko konsa subject sab se zyada acha lagta hai? (skip OK)',
      en: 'Which subject do you like the most? (skip OK)',
      ur: 'کونسا مضمون پسند ہے؟',
    },
    kycOffer: {
      'roman-ur':
        'Bas last sawal · CNIC verify karna chahenge?\n\n• Verify karein → PSS L1 · 3+ AI queries/day\n• Skip karein → PSS L0 · 3 AI queries/day · later kabhi kar sakte hain',
      en:
        'One last thing · would you like to verify your CNIC?\n\n• Verify → PSS L1 · 3+ AI queries/day\n• Skip → PSS L0 · 3 AI queries/day · can do later',
      ur:
        'آخری سوال · CNIC تصدیق کرنا چاہیں گے؟',
    },
  };
  return translations[key]?.[lang] ?? translations[key]?.['roman-ur'] ?? '';
}
