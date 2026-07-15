'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { verifyStoredToken, clearEhbToken, getStoredEhbToken, ehbApi } from '@/lib/api';
import { colors } from '@/lib/theme';
import {
  LayoutGrid, Boxes, Activity as ActivityIcon, Wallet, User as UserIcon,
  Search, Bell, Shield, BookOpen, LifeBuoy, LogOut, Zap, ShoppingCart, Scale,
  GraduationCap, Briefcase, HeartPulse, Hotel, ArrowRight, ArrowUpRight, Plus,
  Sparkles, Mic, CheckCircle2, Clock, ChevronRight, TrendingUp, BadgeCheck,
  Globe, Loader2, Store, Building2, Wrench, Bike, FileText, Factory, Landmark,
  Network, Gavel, Users, LayoutDashboard, Send, Lightbulb, Lock, ShieldCheck,
  Mail, Fingerprint, CreditCard, KeyRound, Smartphone, Monitor, MessageCircle,
} from 'lucide-react';

/* ─── Types ─── */
interface User { ehb_user_id: string; email: string; full_name: string; registered_platforms: string[]; }
type View = 'home' | 'industries' | 'activity' | 'wallet' | 'profile' | 'security' | 'handbook' | 'help';
type AIBox = { tag: string; title: string; text: string; color: string };

const TEAL = '#1D9E75';
const PANEL = '#0B0C16';
const CARD2 = '#181A28';
const APPS: Record<string, string> = { gosellr: 'http://localhost:4002', jps: 'http://localhost:4006' };

/* ─── Sidebar nav ─── */
const NAV_MAIN: { label: string; icon: typeof LayoutGrid; view: View }[] = [
  { label: 'Home', icon: LayoutGrid, view: 'home' },
  { label: 'Industries', icon: Boxes, view: 'industries' },
  { label: 'Activity', icon: ActivityIcon, view: 'activity' },
  { label: 'Wallet', icon: Wallet, view: 'wallet' },
  { label: 'Profile', icon: UserIcon, view: 'profile' },
];
const NAV_SECONDARY: { label: string; icon: typeof Shield; view: View }[] = [
  { label: 'Security', icon: Shield, view: 'security' },
  { label: 'Handbook', icon: BookOpen, view: 'handbook' },
  { label: 'Help & Support', icon: LifeBuoy, view: 'help' },
];

/* ─── Industries ─── */
const INDUSTRIES = [
  { id: 'gosellr', name: 'GoSellr', cat: 'E-Commerce', icon: ShoppingCart, color: '#10B981', live: true, url: APPS.gosellr },
  { id: 'ols', name: 'OLS', cat: 'Legal', icon: Scale, color: '#F59E0B', live: false },
  { id: 'hps', name: 'HPS', cat: 'Education', icon: GraduationCap, color: '#EC4899', live: false },
  { id: 'health', name: 'Healthcare', cat: 'Health', icon: HeartPulse, color: '#EF4444', live: false },
  { id: 'jps', name: 'JPS', cat: 'Jobs', icon: Briefcase, color: '#3B82F6', live: false, url: APPS.jps },
  { id: 'wms', name: 'WMS', cat: 'Hospitality', icon: Hotel, color: '#8B5CF6', live: false },
  { id: 'obs', name: 'OBS', cat: 'Books', icon: BookOpen, color: '#06B6D4', live: false },
  { id: 'more', name: '+31 more', cat: 'All industries', icon: Globe, color: '#7C6EFF', live: false },
];

/* ─── What the user is providing (per-service status + STL) ─── */
const PROVIDED = [
  { name: 'GoSellr Store — Handicrafts', cat: 'E-Commerce · Seller', icon: ShoppingCart, status: 'Active', statusColor: '#1D9E75', stl: 4, color: '#10B981', url: APPS.gosellr },
  { name: 'Math Tutoring', cat: 'Education · Service Provider', icon: GraduationCap, status: 'Under Review', statusColor: '#F59E0B', stl: 2, color: '#EC4899' },
  { name: 'Freelance Web Dev', cat: 'Jobs · JPS', icon: Briefcase, status: 'Pending CRB', statusColor: '#60A5FA', stl: 3, color: '#3B82F6', url: APPS.jps },
];

/* ─── Priority actions — the most important things to do now ─── */
const PRIORITY = [
  { urgency: 'Critical', uColor: '#EF4444', title: 'Complete PSS Level 2', sub: 'Verify CNIC + liveness — required to transact', icon: Shield, act: 'security' as const },
  { urgency: 'High', uColor: '#F59E0B', title: 'Complete CRB capability', sub: 'Pass exam / upload credentials to list & raise STL', icon: BadgeCheck, act: 'security' as const },
  { urgency: 'High', uColor: '#F59E0B', title: 'Add a payout method', sub: 'Link bank or wallet to receive earnings', icon: Wallet, act: 'wallet' as const },
  { urgency: 'Medium', uColor: '#60A5FA', title: 'Resolve “Math Tutoring” review', sub: '1 service awaiting CRB verification', icon: Clock, act: 'security' as const },
  { urgency: 'Medium', uColor: '#60A5FA', title: 'Publish your first product', sub: 'List on GoSellr to start earning', icon: Plus, act: 'gosellr' as const },
];

/* ─── User types ─── */
const USER_TYPES = [
  { name: 'Buyer', icon: ShoppingCart, pillar: 'Business', pss: 1, stl: 1, typ: 4, color: '#10B981' },
  { name: 'Seller', icon: Store, pillar: 'Business', pss: 3, stl: 4, typ: 6, color: '#3B82F6' },
  { name: 'Service Provider', icon: Wrench, pillar: 'Any', pss: 4, stl: 5, typ: 7, color: '#7C6EFF' },
  { name: 'Rider', icon: Bike, pillar: 'Business', pss: 3, stl: 3, typ: 5, color: '#F59E0B' },
  { name: 'Inspector', icon: Search, pillar: 'Any', pss: 4, stl: 5, typ: 7, color: '#06B6D4' },
  { name: 'Franchisee', icon: Globe, pillar: 'Business', pss: 5, stl: 6, typ: 8, color: '#EC4899' },
  { name: 'Employer', icon: Building2, pillar: 'Business', pss: 2, stl: 3, typ: 6, color: '#8B5CF6' },
  { name: 'Job Seeker', icon: FileText, pillar: 'Education', pss: 1, stl: 1, typ: 5, color: '#14B8A6' },
  { name: 'Production Co.', icon: Factory, pillar: 'Business', pss: 8, stl: 8, typ: 8, color: '#F97316' },
  { name: 'Admin (DMO)', icon: Landmark, pillar: 'Internal', pss: 8, stl: 8, typ: 9, color: '#EF4444', note: '7 sub-roles' },
];

/* ─── Dashboards ecosystem ─── */
const DASHBOARDS = [
  { name: 'Home · Unified Identity', icon: LayoutGrid, status: 'live', desc: 'This dashboard — one login for all platforms' },
  { name: 'GoSellr', icon: ShoppingCart, status: 'live', desc: 'E-Commerce industry dashboard' },
  { name: 'Online Franchise', icon: Globe, status: 'building', desc: 'Area tier · OF1–OF4' },
  { name: 'Sub Franchise', icon: Store, status: 'building', desc: 'City tier · PKR 50K/100K/200K' },
  { name: 'Master Franchise', icon: Network, status: 'building', desc: 'District tier · 25 Subs' },
  { name: 'Corporate Franchise', icon: Building2, status: 'building', desc: 'State tier · 25 Masters' },
  { name: 'Country Franchise', icon: Landmark, status: 'building', desc: 'National tier · Founder Co-Pilot' },
  { name: 'Master Admin Panel', icon: Shield, status: 'building', desc: 'Super-admin · AI Founder Co-Pilot' },
  { name: 'DMO Governance', icon: Gavel, status: 'building', desc: '23 modules · 7 officer roles' },
  { name: 'PSS · CRB · JPS Officer', icon: BadgeCheck, status: 'planned', desc: 'Department officer queues' },
  { name: '37+ Industry Dashboards', icon: Boxes, status: 'planned', desc: 'Health · Law · Education · Jobs …' },
];
const DASH_COUNT = {
  live: DASHBOARDS.filter((d) => d.status === 'live').length,
  building: DASHBOARDS.filter((d) => d.status === 'building').length,
  planned: DASHBOARDS.filter((d) => d.status === 'planned').length,
};

/* ─── Full STL 1–10 ─── */
const STL_FULL = [
  { lvl: 1, title: 'Basic Identity', desc: 'Email & identity confirmed. Entity is registered and traceable.', unlocks: ['Browse marketplace', 'Create basic account'], color: '#94A3B8' },
  { lvl: 2, title: 'Platform Compliance', desc: 'Identity + basic platform requirements met.', unlocks: ['Place orders with escrow', 'Save favorites'], color: '#64748B' },
  { lvl: 3, title: 'Financial Validation', desc: 'Financial credentials validated and in good standing.', unlocks: ['File complaints', 'Verified payments'], color: '#3B82F6' },
  { lvl: 4, title: 'Standard Verified', desc: 'Standard trust tier — ready to transact and list.', unlocks: ['List up to 10 products', 'Post verified reviews'], color: '#2563EB' },
  { lvl: 5, title: 'Professional Credentials', desc: 'Industry-specific professional certifications verified.', unlocks: ['Full service listing', 'AI Advisor / Lawyer / Tutor'], color: '#06B6D4' },
  { lvl: 6, title: 'High Trust', desc: 'Proven reliability with strong track record.', unlocks: ['50+ listings · multi-service', 'Featured in search'], color: '#0EA5E9' },
  { lvl: 7, title: 'Experienced · Pro', desc: 'Clean performance history at scale.', unlocks: ['Reduced fees', 'Franchise eligible · priority matching'], color: '#8B5CF6' },
  { lvl: 8, title: 'Expert Tier', desc: 'Top professional standing.', unlocks: ['Team accounts · 1% fee', 'Premium rate card'], color: '#7C3AED' },
  { lvl: 9, title: 'Elite', desc: 'Industry leader, near-maximum trust.', unlocks: ['500+ listings · zero fees (select)', 'Industry governance'], color: '#F59E0B' },
  { lvl: 10, title: 'Maximum · Certified', desc: 'Top-tier entity. Maximum trust. Elite status.', unlocks: ['Elite platform status', 'Highest visibility & rewards'], color: '#00D4FF' },
];

const QUICK_ACTIONS: { label: string; sub: string; icon: typeof Shield; color: string; act: View | 'gosellr' }[] = [
  { label: 'Verify Identity', sub: 'PSS', icon: Shield, color: '#7C6EFF', act: 'security' },
  { label: 'Browse Services', sub: 'Explore', icon: Boxes, color: '#3B82F6', act: 'industries' },
  { label: 'My Wallet', sub: 'Balance', icon: Wallet, color: TEAL, act: 'wallet' },
  { label: 'Get Support', sub: 'Help', icon: LifeBuoy, color: '#F59E0B', act: 'help' },
];

const CURRENT_LEVEL = 1; // new account

/* ════════════════════ PAGE ════════════════════ */
export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<View>('home');
  const [panel, setPanel] = useState<'userTypes' | 'dashboards' | null>(null);
  const [selectedStl, setSelectedStl] = useState(CURRENT_LEVEL);
  const [aiQuery, setAiQuery] = useState('');
  const [userBoxes, setUserBoxes] = useState<AIBox[]>([]);

  useEffect(() => {
    verifyStoredToken().then((u) => {
      if (!u) router.replace('/login');
      else { setUser(u as User); setLoading(false); }
    });
  }, [router]);

  const handleLogout = async () => {
    const token = getStoredEhbToken();
    if (token) await ehbApi.logout(token);
    else clearEhbToken();
    router.replace('/login');
  };

  function go(v: View) { setView(v); }
  function openApp(url?: string) { if (url) window.open(url, '_blank', 'noopener'); }
  function aiSay(tag: string, title: string, text: string, color = colors.accent.purple) {
    setUserBoxes((p) => [{ tag, title, text, color }, ...p].slice(0, 6));
  }
  function aiAnswer(q: string) {
    const s = q.toLowerCase();
    if (/wallet|paisa|balance|fund/.test(s)) return 'Your EHB wallet balance is PKR 0. Sale payouts land here automatically. Open Wallet → Add funds to top up.';
    if (/stl|level|trust|score/.test(s)) return 'You are at STL 1 (Basic Identity Verified). Complete CRB capability checks to climb toward STL 10 and unlock more.';
    if (/sell|product|gosellr|business|list/.test(s)) return 'To start selling: open GoSellr (live), list a product, then pass PSS + CRB to earn an STL badge buyers can see.';
    if (/verify|pss|kyc|identity/.test(s)) return 'Open Verify Identity (PSS). Add CNIC + liveness to move STL 1 → STL 2 and unlock transactions.';
    if (/job|jps|hire|employ/.test(s)) return 'JPS (Jobs) is coming soon. Post jobs as an Employer or apply as a Job Seeker — matched by STL, skills and CRB.';
    if (/franchise/.test(s)) return 'EHB runs a 5-tier franchise model (Online → Country). Franchise dashboards are being built — see EHB Dashboards.';
    return `Searching “${q.trim()}”… Tip: raise your STL and explore the 38 industries. I'll surface your next best action here.`;
  }
  function submitAI(text?: string) {
    const q = (text ?? aiQuery).trim();
    if (!q) return;
    aiSay('Answer', 'EHB AI', aiAnswer(q), colors.accent.purple);
    setAiQuery('');
  }

  /* AI sidebar context boxes — "AI decides what to show" */
  const contextBoxes: AIBox[] = useMemo(() => {
    const reg = user?.registered_platforms ?? [];
    const boxes: AIBox[] = [
      { tag: 'Status', title: 'Account active', text: `STL ${CURRENT_LEVEL} · PSS verified · CRB pending · ${reg.length} platform(s) joined.`, color: TEAL },
      { tag: 'Next step', title: 'Complete CRB', text: 'Verify your capability (exam / credentials) to raise STL and unlock listings.', color: '#7C6EFF' },
    ];
    const sel = STL_FULL[selectedStl - 1];
    if (selectedStl > CURRENT_LEVEL) boxes.push({ tag: 'STL path', title: `Reach STL ${selectedStl}`, text: `${sel.title}: ${sel.unlocks.join(' · ')}.`, color: sel.color });
    if (view === 'wallet') boxes.push({ tag: 'Wallet', title: 'Empty wallet', text: 'Add funds or make your first sale to see balance grow.', color: TEAL });
    if (view === 'industries') boxes.push({ tag: 'Opportunity', title: 'GoSellr is live', text: 'Start here — list a product and earn 70% commission.', color: '#10B981' });
    if (view === 'security') boxes.push({ tag: 'Security', title: 'Enable 2FA', text: 'Two-factor + PSS L2 strongly recommended before transacting.', color: '#60A5FA' });
    boxes.push({ tag: 'Insight', title: 'Provider status', text: `You provide ${PROVIDED.length} services (1 active · 2 awaiting verification) & consume ${reg.length}. Complete CRB to activate them.`, color: '#F59E0B' });
    return boxes;
  }, [user, selectedStl, view]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: colors.bg.page }}>
        <Loader2 className="h-7 w-7 animate-spin" style={{ color: colors.accent.purple }} />
      </div>
    );
  }

  const firstName = user?.full_name?.split(' ')[0] ?? 'User';
  const initials = (user?.full_name ?? 'U').split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
  const registered = user?.registered_platforms ?? [];
  const consuming = INDUSTRIES.filter((i) => registered.includes(i.id));
  const viewLabel = view === 'home' ? 'Dashboard' : view.charAt(0).toUpperCase() + view.slice(1);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: colors.bg.page, color: colors.text.primary, fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* ═══ LEFT NAV ═══ */}
      <aside className="flex-shrink-0 flex flex-col" style={{ width: 236, background: PANEL, borderRight: `1px solid ${colors.border.subtle}` }}>
        <button onClick={() => go('home')} className="flex items-center gap-2.5 px-4 h-16 w-full" style={{ borderBottom: `1px solid ${colors.border.subtle}`, background: 'transparent', border: 'none', cursor: 'pointer' }}>
          <div className="h-9 w-9 rounded-xl flex items-center justify-center font-black text-sm" style={{ background: 'linear-gradient(135deg,#7C6EFF,#B59BF5)', color: '#fff' }}>E</div>
          <div className="text-left"><p className="font-bold leading-none" style={{ fontSize: 14 }}>EHB Portal</p><p style={{ fontSize: 10, color: colors.text.muted, marginTop: 3 }}>Unified Identity</p></div>
        </button>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <p style={{ fontSize: 10, color: colors.text.muted, letterSpacing: '.12em' }} className="px-2 mb-2 font-semibold uppercase">Menu</p>
          <div className="flex flex-col gap-0.5 mb-5">
            {NAV_MAIN.map(({ label, icon: Icon, view: v }) => {
              const active = view === v;
              return (
                <button key={label} onClick={() => go(v)} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-left relative" style={{ background: active ? colors.nav.activeBg : 'transparent', color: active ? colors.text.primary : colors.text.secondary, border: 'none', cursor: 'pointer' }}>
                  {active && <span style={{ position: 'absolute', left: 0, top: 8, bottom: 8, width: 3, borderRadius: 4, background: colors.accent.purple }} />}
                  <Icon size={18} style={{ color: active ? colors.accent.purple : colors.icon.inactive }} />
                  <span style={{ fontSize: 13, fontWeight: active ? 600 : 500 }}>{label}</span>
                </button>
              );
            })}
          </div>
          <p style={{ fontSize: 10, color: colors.text.muted, letterSpacing: '.12em' }} className="px-2 mb-2 font-semibold uppercase">Account</p>
          <div className="flex flex-col gap-0.5">
            {NAV_SECONDARY.map(({ label, icon: Icon, view: v }) => {
              const active = view === v;
              return (
                <button key={label} onClick={() => go(v)} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-left" style={{ background: active ? colors.nav.activeBg : 'transparent', color: active ? colors.text.primary : colors.text.secondary, border: 'none', cursor: 'pointer' }}>
                  <Icon size={18} style={{ color: active ? colors.accent.purple : colors.icon.inactive }} />
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="mx-3 mb-3 p-3.5 rounded-2xl" style={{ background: 'linear-gradient(160deg,#1A1640,#11121B)', border: `1px solid ${colors.border.accent}` }}>
          <div className="flex items-center gap-2 mb-1.5"><Zap size={15} style={{ color: colors.accent.DEFAULT }} /><span style={{ fontSize: 12.5, fontWeight: 700 }}>Activate EHB Pro</span></div>
          <p style={{ fontSize: 11, color: colors.text.secondary, lineHeight: 1.5 }} className="mb-2.5">Unlock all features across EHB platforms.</p>
          <button onClick={() => aiSay('Pro', 'EHB Pro', 'EHB Pro unlocks AI tools, lower fees and priority verification. Billing launches with the wallet.')} className="w-full py-2 rounded-lg font-semibold" style={{ fontSize: 12, background: colors.accent.DEFAULT, color: colors.accent.text, border: 'none', cursor: 'pointer' }}>Upgrade Now</button>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-3 px-5 py-3.5" style={{ borderTop: `1px solid ${colors.border.subtle}`, background: 'transparent', border: 'none', cursor: 'pointer', color: colors.text.secondary }}>
          <LogOut size={17} /><span style={{ fontSize: 13, fontWeight: 500 }}>Logout</span>
        </button>
      </aside>

      {/* ═══ CENTER ═══ */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center justify-between px-7 h-16 flex-shrink-0" style={{ borderBottom: `1px solid ${colors.border.subtle}`, background: PANEL }}>
          <div style={{ fontSize: 13, color: colors.text.muted }}>Pages / <span style={{ color: colors.text.primary, fontWeight: 600 }}>{viewLabel}</span></div>
          <form onSubmit={(e) => { e.preventDefault(); submitAI(aiQuery); }} className="hidden md:flex items-center gap-2 px-3.5 rounded-xl" style={{ width: 340, height: 38, background: colors.bg.input }}>
            <Search size={16} style={{ color: colors.text.muted }} />
            <input value={aiQuery} onChange={(e) => setAiQuery(e.target.value)} placeholder="Search or ask EHB AI…" className="bg-transparent flex-1 outline-none" style={{ fontSize: 13, color: colors.text.primary }} />
          </form>
          <div className="flex items-center gap-3">
            <button onClick={() => aiSay('Notifications', 'Inbox', 'You have no new notifications. Approvals & order updates will appear here.', '#60A5FA')} className="relative flex items-center justify-center rounded-xl" style={{ width: 38, height: 38, background: colors.bg.input, border: 'none', cursor: 'pointer' }}>
              <Bell size={17} style={{ color: colors.text.secondary }} /><span style={{ position: 'absolute', top: 9, right: 10, width: 7, height: 7, borderRadius: 99, background: colors.semantic.danger }} />
            </button>
            <button onClick={() => go('profile')} className="flex items-center gap-2.5 pl-2.5 pr-3 py-1.5 rounded-xl" style={{ background: colors.bg.input, border: 'none', cursor: 'pointer' }}>
              <div className="h-8 w-8 rounded-full flex items-center justify-center font-bold" style={{ fontSize: 12, background: 'linear-gradient(135deg,#7C6EFF,#B59BF5)', color: '#fff' }}>{initials}</div>
              <div className="hidden sm:block text-left"><p style={{ fontSize: 12.5, fontWeight: 600, lineHeight: 1.1, color: colors.text.primary }}>{firstName}</p><p style={{ fontSize: 10, color: TEAL }}>● Active</p></div>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-7 py-6" style={{ scrollbarWidth: 'thin' }}>
          <div className="flex flex-col gap-6">
            {view === 'home' && (
              <HomeView
                user={user} firstName={firstName} initials={initials} consuming={consuming} registered={registered}
                panel={panel} setPanel={setPanel} selectedStl={selectedStl} setSelectedStl={setSelectedStl}
                go={go} openApp={openApp}
              />
            )}
            {view === 'industries' && <IndustriesView openApp={openApp} />}
            {view === 'activity' && <ActivityView email={user?.email ?? ''} />}
            {view === 'wallet' && <WalletView aiSay={aiSay} />}
            {view === 'profile' && <ProfileView user={user} initials={initials} consuming={consuming} go={go} />}
            {view === 'security' && <SecurityView aiSay={aiSay} />}
            {view === 'handbook' && <HandbookView aiSay={aiSay} />}
            {view === 'help' && <HelpView aiSay={aiSay} />}
          </div>
        </main>
      </div>

      {/* ═══ RIGHT AI SIDEBAR ═══ */}
      <aside className="hidden xl:flex flex-col flex-shrink-0" style={{ width: 320, background: PANEL, borderLeft: `1px solid ${colors.border.subtle}` }}>
        <div className="flex items-center justify-between px-5 h-16 flex-shrink-0" style={{ borderBottom: `1px solid ${colors.border.subtle}` }}>
          <div className="flex items-center gap-2.5">
            <span className="flex items-center justify-center rounded-xl" style={{ width: 32, height: 32, background: `${colors.accent.purple}26` }}><Sparkles size={16} style={{ color: colors.accent.DEFAULT }} /></span>
            <div><p style={{ fontSize: 13.5, fontWeight: 700 }}>EHB AI</p><p style={{ fontSize: 10, color: TEAL }}>● Online · assisting</p></div>
          </div>
          <Lightbulb size={16} style={{ color: colors.text.muted }} />
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3" style={{ scrollbarWidth: 'thin' }}>
          <p style={{ fontSize: 11, color: colors.text.muted }}>What I&apos;m doing for you right now —</p>
          {[...userBoxes, ...contextBoxes].map((b, i) => (
            <div key={i} className="rounded-2xl p-3.5" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}` }}>
              <div className="flex items-center gap-2 mb-1.5">
                <span style={{ width: 7, height: 7, borderRadius: 99, background: b.color }} />
                <span style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '.08em', color: b.color }} className="uppercase">{b.tag}</span>
              </div>
              <p style={{ fontSize: 12.5, fontWeight: 700, color: colors.text.primary }} className="mb-0.5">{b.title}</p>
              <p style={{ fontSize: 11.5, color: colors.text.secondary, lineHeight: 1.5 }}>{b.text}</p>
            </div>
          ))}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); submitAI(); }} className="flex-shrink-0 p-3.5" style={{ borderTop: `1px solid ${colors.border.subtle}` }}>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: colors.bg.input }}>
            <input value={aiQuery} onChange={(e) => setAiQuery(e.target.value)} placeholder="Ask EHB AI…" className="flex-1 bg-transparent outline-none" style={{ fontSize: 12.5, color: colors.text.primary }} />
            <button type="button" onClick={() => aiSay('Voice', 'Listening…', 'Voice commands accept Urdu & English, e.g. “Karachi mein math tuition chahiye”.')} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}><Mic size={15} style={{ color: colors.text.muted }} /></button>
            <button type="submit" className="flex items-center justify-center rounded-lg" style={{ width: 28, height: 28, background: colors.accent.muted, border: 'none', cursor: 'pointer' }}><Send size={14} style={{ color: colors.accent.DEFAULT }} /></button>
          </div>
        </form>
      </aside>
    </div>
  );
}

/* ════════════════════ VIEWS ════════════════════ */
function HomeView(props: {
  user: User | null; firstName: string; initials: string; consuming: typeof INDUSTRIES; registered: string[];
  panel: 'userTypes' | 'dashboards' | null; setPanel: (p: 'userTypes' | 'dashboards' | null) => void;
  selectedStl: number; setSelectedStl: (n: number) => void; go: (v: View) => void; openApp: (u?: string) => void;
}) {
  const { user, firstName, initials, consuming, panel, setPanel, selectedStl, setSelectedStl, go, openApp } = props;
  const sel = STL_FULL[selectedStl - 1];

  return (
    <>
      {/* IDENTITY + STATUS */}
      <section className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 relative overflow-hidden rounded-3xl p-6" style={{ background: 'linear-gradient(135deg,#1A1640 0%,#11121B 60%)', border: `1px solid ${colors.border.medium}` }}>
          <div style={{ position: 'absolute', right: -40, top: -40, width: 200, height: 200, borderRadius: 999, background: 'radial-gradient(circle,#7C6EFF44,transparent 70%)' }} />
          <div className="relative flex items-start gap-4">
            <div className="relative flex-shrink-0">
              <div className="h-16 w-16 rounded-2xl flex items-center justify-center font-black" style={{ fontSize: 22, background: 'linear-gradient(135deg,#7C6EFF,#B59BF5)', color: '#fff', boxShadow: '0 8px 24px rgba(124,110,255,0.4)' }}>{initials}</div>
              <span style={{ position: 'absolute', bottom: -2, right: -2, width: 16, height: 16, borderRadius: 99, background: TEAL, border: `2px solid ${PANEL}` }} />
            </div>
            <div className="min-w-0">
              <p style={{ fontSize: 11, letterSpacing: '.12em', color: colors.accent.DEFAULT }} className="font-semibold uppercase mb-1">Your EHB Identity</p>
              <h1 style={{ fontSize: 22, fontWeight: 700 }} className="leading-tight">Welcome back, <span style={{ color: colors.accent.DEFAULT }}>{firstName}</span> 👋</h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2">
                <span className="inline-flex items-center gap-1.5" style={{ fontSize: 12, color: colors.text.secondary }}><Mail size={12} /> {user?.email}</span>
                <span className="inline-flex items-center gap-1.5" style={{ fontSize: 12, color: colors.text.secondary }}><Fingerprint size={12} /> {user?.ehb_user_id?.slice(0, 14) ?? '—'}</span>
                <span className="inline-flex items-center gap-1.5" style={{ fontSize: 12, color: colors.text.secondary }}><ShoppingCart size={12} /> Buyer</span>
              </div>
            </div>
          </div>

          {/* What you're doing on EHB */}
          <div className="relative mt-4 p-3.5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
            <p style={{ fontSize: 12.5, color: colors.text.secondary, lineHeight: 1.6 }}>
              <span style={{ color: colors.text.primary, fontWeight: 600 }}>What you&apos;re doing on EHB:</span> New member exploring the ecosystem.
              You currently <b style={{ color: TEAL }}>provide {PROVIDED.length}</b> and <b style={{ color: '#60A5FA' }}>consume {consuming.length}</b> services at <b style={{ color: colors.accent.DEFAULT }}>STL 1</b>. Next: complete PSS &amp; CRB to raise your STL.
            </p>
          </div>

          {/* Key info chips */}
          <div className="relative flex flex-wrap gap-2 mt-3.5">
            {[
              { k: 'Status', v: 'Active', c: TEAL },
              { k: 'Trust', v: 'STL 1', c: colors.accent.DEFAULT },
              { k: 'PSS', v: 'Verified', c: TEAL },
              { k: 'CRB', v: 'Pending', c: '#F59E0B' },
              { k: 'Wallet', v: 'PKR 0', c: '#60A5FA' },
            ].map((c) => (
              <span key={c.k} className="px-2.5 py-1 rounded-lg" style={{ fontSize: 11, background: CARD2, border: `1px solid ${colors.border.subtle}` }}>
                <span style={{ color: colors.text.muted }}>{c.k} </span><span style={{ color: c.c, fontWeight: 700 }}>{c.v}</span>
              </span>
            ))}
          </div>

          <div className="relative flex flex-wrap gap-2.5 mt-4">
            <button onClick={() => go('industries')} className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold" style={{ fontSize: 13, background: colors.accent.DEFAULT, color: colors.accent.text, border: 'none', cursor: 'pointer' }}>Explore Modules <ArrowRight size={15} /></button>
            <button onClick={() => go('profile')} className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold" style={{ fontSize: 13, background: 'transparent', color: colors.text.primary, border: `1px solid ${colors.border.medium}`, cursor: 'pointer' }}>View Profile</button>
          </div>
        </div>

        {/* Trust card */}
        <div className="rounded-3xl p-6 flex flex-col" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}` }}>
          <div className="flex items-center justify-between mb-4"><span style={{ fontSize: 12, color: colors.text.muted }} className="font-semibold uppercase tracking-wider">Trust Level</span><BadgeCheck size={18} style={{ color: TEAL }} /></div>
          <div className="flex items-center gap-4 mb-4">
            <ProgressRing value={1} max={10} />
            <div><p style={{ fontSize: 22, fontWeight: 800, color: colors.accent.DEFAULT }}>STL 1</p><p style={{ fontSize: 12, color: colors.text.secondary }}>Basic Identity Verified</p></div>
          </div>
          <div className="flex flex-col gap-2 mt-auto">
            <StatusRow label="PSS — Identity" ok /><StatusRow label="CRB — Capability" /><StatusRow label="DMO — Standing" ok />
          </div>
        </div>
      </section>

      {/* TOGGLE BUTTONS */}
      <section>
        <div className="flex flex-wrap gap-3">
          {([
            { key: 'userTypes', label: 'EHB User Types', sub: '10 types', icon: Users, color: '#7C6EFF' },
            { key: 'dashboards', label: 'EHB Dashboards', sub: '45+ dashboards', icon: LayoutDashboard, color: '#60A5FA' },
          ] as const).map((b) => {
            const Icon = b.icon; const active = panel === b.key;
            return (
              <button key={b.key} onClick={() => setPanel(active ? null : b.key)} className="flex items-center gap-3 px-5 py-3.5 rounded-2xl" style={{ background: active ? `${b.color}1F` : colors.bg.card, border: `1px solid ${active ? b.color : colors.border.subtle}`, cursor: 'pointer' }}>
                <span className="flex items-center justify-center rounded-xl" style={{ width: 42, height: 42, background: `${b.color}26` }}><Icon size={20} style={{ color: b.color }} /></span>
                <div className="text-left"><p style={{ fontSize: 14, fontWeight: 700 }}>{b.label}</p><p style={{ fontSize: 11.5, color: colors.text.muted }}>{b.sub}</p></div>
                <ChevronRight size={18} style={{ color: active ? b.color : colors.text.muted, transform: active ? 'rotate(90deg)' : 'none', transition: 'transform .2s' }} />
              </button>
            );
          })}
        </div>
        {panel === 'userTypes' && <UserTypesPanel />}
        {panel === 'dashboards' && <DashboardsPanel />}
      </section>

      {/* STL 1–10 CARDS */}
      <section>
        <SectionTitle title="EHB-STL-LEVEL" right="Tap a level to see what it unlocks" />
        <div className="grid grid-cols-5 lg:grid-cols-10 gap-2.5">
          {STL_FULL.map((s) => {
            const active = selectedStl === s.lvl; const achieved = s.lvl <= CURRENT_LEVEL;
            return (
              <button key={s.lvl} onClick={() => setSelectedStl(s.lvl)} className="flex flex-col items-center gap-1 py-3 rounded-xl" style={{ background: active ? `${s.color}26` : colors.bg.card, border: `1px solid ${active ? s.color : colors.border.subtle}`, cursor: 'pointer' }}>
                <span className="flex items-center justify-center rounded-lg" style={{ width: 30, height: 30, background: `${s.color}22` }}>
                  {achieved ? <CheckCircle2 size={15} style={{ color: s.color }} /> : <Lock size={13} style={{ color: s.color }} />}
                </span>
                <span style={{ fontSize: 12, fontWeight: 800, color: s.color }}>L{s.lvl}</span>
              </button>
            );
          })}
        </div>
        {/* Selected level detail */}
        <div className="mt-4 rounded-2xl p-5" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}` }}>
          <div className="flex items-center gap-3 mb-2">
            <span className="flex items-center justify-center rounded-xl" style={{ width: 40, height: 40, background: `${sel.color}22` }}><TrendingUp size={19} style={{ color: sel.color }} /></span>
            <div>
              <p style={{ fontSize: 16, fontWeight: 800, color: sel.color }}>STL {sel.lvl} · {sel.title}</p>
              <p style={{ fontSize: 12, color: selectedStl <= CURRENT_LEVEL ? TEAL : colors.text.muted }}>{selectedStl <= CURRENT_LEVEL ? 'Achieved' : 'Locked — raise your STL to unlock'}</p>
            </div>
          </div>
          <p style={{ fontSize: 13, color: colors.text.secondary, lineHeight: 1.6 }} className="mb-3">{sel.desc}</p>
          <div className="flex flex-wrap gap-2">
            {sel.unlocks.map((u) => (
              <span key={u} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg" style={{ fontSize: 11.5, background: CARD2, color: colors.text.secondary }}>
                <CheckCircle2 size={12} style={{ color: sel.color }} /> {u}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section>
        <SectionTitle title="Quick Actions" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {QUICK_ACTIONS.map((a) => {
            const Icon = a.icon;
            return (
              <button key={a.label} onClick={() => a.act === 'gosellr' ? openApp(APPS.gosellr) : go(a.act as View)} className="flex flex-col items-start gap-3 p-5 rounded-2xl hover:-translate-y-0.5 transition-transform" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}`, cursor: 'pointer', textAlign: 'left' }}>
                <span className="flex items-center justify-center rounded-xl" style={{ width: 46, height: 46, background: `${a.color}1F` }}><Icon size={22} style={{ color: a.color }} /></span>
                <div><p style={{ fontSize: 14, fontWeight: 600, color: colors.text.primary }}>{a.label}</p><p style={{ fontSize: 11.5, color: colors.text.muted }}>{a.sub}</p></div>
              </button>
            );
          })}
        </div>
      </section>

      {/* PROVIDING / CONSUMING */}
      <section className="grid lg:grid-cols-2 gap-5">
        <div className="rounded-3xl p-6" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}` }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5"><span className="flex items-center justify-center rounded-lg" style={{ width: 32, height: 32, background: `${TEAL}1F` }}><Store size={16} style={{ color: TEAL }} /></span><div><p style={{ fontSize: 14.5, fontWeight: 700 }}>I&apos;m Providing</p><p style={{ fontSize: 11.5, color: colors.text.muted }}>Services you sell · status &amp; STL</p></div></div>
            <span style={{ fontSize: 20, fontWeight: 800, color: TEAL }}>{PROVIDED.length}</span>
          </div>
          <div className="flex flex-col gap-2.5">
            {PROVIDED.map((p) => { const Icon = p.icon; return (
              <button key={p.name} onClick={() => openApp(p.url)} className="flex items-center gap-3 p-3 rounded-xl w-full text-left" style={{ background: CARD2, border: 'none', cursor: 'pointer' }}>
                <span className="flex items-center justify-center rounded-lg flex-shrink-0" style={{ width: 34, height: 34, background: `${p.color}1F` }}><Icon size={17} style={{ color: p.color }} /></span>
                <div className="flex-1 min-w-0"><p style={{ fontSize: 13, fontWeight: 600 }} className="truncate">{p.name}</p><p style={{ fontSize: 11, color: colors.text.muted }}>{p.cat}</p></div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="px-1.5 py-0.5 rounded-md" style={{ fontSize: 9.5, fontWeight: 700, color: p.statusColor, background: `${p.statusColor}1F` }}>{p.status}</span>
                  <span className="px-1.5 py-0.5 rounded-md" style={{ fontSize: 9.5, fontWeight: 700, color: colors.accent.DEFAULT, background: `${colors.accent.purple}22` }}>STL {p.stl}</span>
                </div>
              </button>); })}
          </div>
        </div>
        <div className="rounded-3xl p-6" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}` }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5"><span className="flex items-center justify-center rounded-lg" style={{ width: 32, height: 32, background: '#3B82F61F' }}><ShoppingCart size={16} style={{ color: '#60A5FA' }} /></span><div><p style={{ fontSize: 14.5, fontWeight: 700 }}>I&apos;m Consuming</p><p style={{ fontSize: 11.5, color: colors.text.muted }}>Services you use</p></div></div>
            <span style={{ fontSize: 20, fontWeight: 800, color: '#60A5FA' }}>{consuming.length}</span>
          </div>
          {consuming.length > 0 ? (
            <div className="flex flex-col gap-2.5">{consuming.map((c) => { const Icon = c.icon; return (
              <button key={c.id} onClick={() => openApp(c.url)} className="flex items-center gap-3 p-3 rounded-xl w-full text-left" style={{ background: CARD2, border: 'none', cursor: 'pointer' }}>
                <span className="flex items-center justify-center rounded-lg" style={{ width: 34, height: 34, background: `${c.color}1F` }}><Icon size={17} style={{ color: c.color }} /></span>
                <div className="flex-1"><p style={{ fontSize: 13, fontWeight: 600 }}>{c.name}</p><p style={{ fontSize: 11, color: colors.text.muted }}>{c.cat}</p></div><ChevronRight size={16} style={{ color: colors.text.muted }} />
              </button>); })}</div>
          ) : <EmptyState icon={ShoppingCart} text="No active services yet." cta="Browse platforms" color="#60A5FA" onClick={() => go('industries')} />}
        </div>
      </section>

      {/* PRIORITY ACTIONS */}
      <section>
        <SectionTitle title="Priority — what you must do" right="Most important first" />
        <div className="grid sm:grid-cols-2 gap-3">
          {PRIORITY.map((p, i) => { const Icon = p.icon; return (
            <button key={i} onClick={() => p.act === 'gosellr' ? openApp(APPS.gosellr) : go(p.act as View)} className="flex items-center gap-3 p-4 rounded-2xl text-left hover:-translate-y-0.5 transition-transform" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}`, cursor: 'pointer' }}>
              <span className="flex items-center justify-center rounded-xl flex-shrink-0" style={{ width: 42, height: 42, background: `${p.uColor}1F` }}><Icon size={19} style={{ color: p.uColor }} /></span>
              <div className="flex-1 min-w-0"><p style={{ fontSize: 13.5, fontWeight: 700, color: colors.text.primary }}>{p.title}</p><p style={{ fontSize: 11.5, color: colors.text.muted }}>{p.sub}</p></div>
              <span className="px-2 py-0.5 rounded-full flex-shrink-0" style={{ fontSize: 9.5, fontWeight: 700, color: p.uColor, background: `${p.uColor}1F` }}>{p.urgency}</span>
            </button>); })}
        </div>
      </section>

      {/* ACTIVE SERVICES */}
      <section><SectionTitle title="Active Services" right="38 industries" /><IndustriesGrid openApp={openApp} /></section>
    </>
  );
}

function IndustriesView({ openApp }: { openApp: (u?: string) => void }) {
  return (
    <section>
      <PageHeading title="Industries" sub="All 38 EHB industries. GoSellr is live — the rest roll out next." />
      <IndustriesGrid openApp={openApp} />
    </section>
  );
}
function IndustriesGrid({ openApp }: { openApp: (u?: string) => void }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {INDUSTRIES.map((ind) => { const Icon = ind.icon;
        return (
          <button key={ind.id} onClick={() => openApp(ind.url)} className="group relative flex flex-col gap-3 p-5 rounded-2xl hover:-translate-y-1 transition-transform text-left" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}`, cursor: ind.url ? 'pointer' : 'default' }}>
            <div className="flex items-center justify-between">
              <span className="flex items-center justify-center rounded-xl" style={{ width: 44, height: 44, background: `${ind.color}1F` }}><Icon size={21} style={{ color: ind.color }} /></span>
              {ind.live ? <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full" style={{ fontSize: 10, fontWeight: 700, color: TEAL, background: `${TEAL}1F` }}><CheckCircle2 size={11} /> LIVE</span> : <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full" style={{ fontSize: 10, fontWeight: 600, color: colors.text.muted, background: CARD2 }}><Clock size={11} /> SOON</span>}
            </div>
            <div><p style={{ fontSize: 14, fontWeight: 700, color: colors.text.primary }}>{ind.name}</p><p style={{ fontSize: 11.5, color: colors.text.muted }}>{ind.cat}</p></div>
            {ind.url && <ArrowUpRight size={15} style={{ position: 'absolute', right: 14, bottom: 14, color: colors.text.muted }} className="opacity-0 group-hover:opacity-100 transition-opacity" />}
          </button>
        ); })}
    </div>
  );
}

function ActivityView({ email }: { email: string }) {
  return (
    <section className="grid lg:grid-cols-2 gap-5">
      <div className="rounded-3xl p-6" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}` }}>
        <SectionTitle title="Recent Activity" inline />
        <div className="flex flex-col gap-1 mt-3">
          <ActivityRow icon={BadgeCheck} color={TEAL} title="EHB identity activated" time="Just now" />
          <ActivityRow icon={Shield} color="#7C6EFF" title="PSS — basic identity verified" time="Today" />
          <ActivityRow icon={UserIcon} color="#60A5FA" title={`Account created · ${email}`} time="Today" />
          <ActivityRow icon={TrendingUp} color="#F59E0B" title="STL 1 assigned" time="Today" last />
        </div>
      </div>
      <div className="rounded-3xl p-6" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}` }}>
        <SectionTitle title="Pending Tasks" inline />
        <div className="flex flex-col gap-2.5 mt-3">
          <PendingTask color="#7C6EFF" title="Complete PSS verification" sub="Raise your STL level to unlock more" />
          <PendingTask color={TEAL} title="Add a service to start providing" sub="List on GoSellr (live)" />
          <PendingTask color="#60A5FA" title="Explore platforms" sub="Discover all 38 industries" />
        </div>
      </div>
    </section>
  );
}

function WalletView({ aiSay }: { aiSay: (t: string, ti: string, tx: string, c?: string) => void }) {
  return (
    <section className="flex flex-col gap-5">
      <PageHeading title="Wallet" sub="Your EHB wallet — escrow, payouts and balances in one place." />
      <div className="grid md:grid-cols-3 gap-5">
        <div className="md:col-span-1 rounded-3xl p-6" style={{ background: 'linear-gradient(135deg,#1A1640,#11121B)', border: `1px solid ${colors.border.medium}` }}>
          <p style={{ fontSize: 12, color: colors.text.muted }} className="uppercase tracking-wider mb-2">Available balance</p>
          <p style={{ fontSize: 34, fontWeight: 800, color: '#fff' }}>PKR 0</p>
          <p style={{ fontSize: 12, color: colors.text.secondary }} className="mt-1">No funds yet</p>
          <button onClick={() => aiSay('Wallet', 'Add funds', 'Wallet top-up & withdrawals launch with the payments module. Sale payouts will land here automatically.', TEAL)} className="mt-4 w-full py-2.5 rounded-xl font-semibold" style={{ fontSize: 13, background: TEAL, color: '#04140E', border: 'none', cursor: 'pointer' }}>Add Funds</button>
        </div>
        <div className="md:col-span-2 rounded-3xl p-6" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}` }}>
          <SectionTitle title="Transactions" inline />
          <div className="flex flex-col items-center justify-center text-center py-12 mt-3 rounded-2xl" style={{ background: CARD2, border: `1px dashed ${colors.border.medium}` }}>
            <CreditCard size={26} style={{ color: colors.text.muted }} />
            <p style={{ fontSize: 13, color: colors.text.secondary }} className="mt-2">No transactions yet.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProfileView({ user, initials, consuming, go }: { user: User | null; initials: string; consuming: typeof INDUSTRIES; go: (v: View) => void }) {
  const rows = [
    { k: 'Full name', v: user?.full_name ?? '—', icon: UserIcon },
    { k: 'Email', v: user?.email ?? '—', icon: Mail },
    { k: 'EHB ID', v: user?.ehb_user_id ?? '—', icon: Fingerprint },
    { k: 'Account type', v: 'Buyer (default)', icon: ShoppingCart },
    { k: 'Trust level', v: 'STL 1 · Basic Identity', icon: TrendingUp },
    { k: 'Status', v: 'Active', icon: CheckCircle2 },
  ];
  return (
    <section className="flex flex-col gap-5">
      <PageHeading title="Profile" sub="Your unified EHB identity used across every platform." />
      <div className="rounded-3xl p-6" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}` }}>
        <div className="flex items-center gap-4 mb-6">
          <div className="h-20 w-20 rounded-3xl flex items-center justify-center font-black" style={{ fontSize: 26, background: 'linear-gradient(135deg,#7C6EFF,#B59BF5)', color: '#fff' }}>{initials}</div>
          <div>
            <p style={{ fontSize: 20, fontWeight: 800 }}>{user?.full_name}</p>
            <p style={{ fontSize: 12.5, color: colors.text.secondary }}>{user?.email}</p>
            <div className="flex gap-2 mt-2">
              <span className="px-2 py-0.5 rounded-md" style={{ fontSize: 11, fontWeight: 700, background: `${colors.accent.purple}22`, color: colors.accent.DEFAULT }}>STL 1</span>
              <span className="px-2 py-0.5 rounded-md" style={{ fontSize: 11, fontWeight: 700, background: `${TEAL}1F`, color: TEAL }}>Active</span>
            </div>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {rows.map((r) => { const Icon = r.icon; return (
            <div key={r.k} className="flex items-center gap-3 p-3.5 rounded-xl" style={{ background: CARD2 }}>
              <Icon size={16} style={{ color: colors.text.muted }} />
              <div className="min-w-0"><p style={{ fontSize: 10.5, color: colors.text.muted }} className="uppercase tracking-wider">{r.k}</p><p style={{ fontSize: 13, fontWeight: 600, color: colors.text.primary }} className="truncate">{r.v}</p></div>
            </div>); })}
        </div>
        <button onClick={() => go('security')} className="mt-5 flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold" style={{ fontSize: 13, background: colors.accent.DEFAULT, color: colors.accent.text, border: 'none', cursor: 'pointer' }}>Manage Security <ArrowRight size={15} /></button>
      </div>
    </section>
  );
}

function SecurityView({ aiSay }: { aiSay: (t: string, ti: string, tx: string, c?: string) => void }) {
  const items = [
    { icon: KeyRound, title: 'Password', sub: 'Last changed — never', cta: 'Change', color: '#7C6EFF' },
    { icon: Smartphone, title: 'Two-factor (2FA)', sub: 'Not enabled', cta: 'Enable', color: '#F59E0B' },
    { icon: ShieldCheck, title: 'PSS Verification', sub: 'STL 1 · raise to L2', cta: 'Verify', color: TEAL },
    { icon: Monitor, title: 'Active sessions', sub: '1 device · this browser', cta: 'Review', color: '#60A5FA' },
  ];
  return (
    <section className="flex flex-col gap-5">
      <PageHeading title="Security" sub="Protect your EHB identity. PSS L2 + 2FA recommended before transacting." />
      <div className="flex flex-col gap-3">
        {items.map((it) => { const Icon = it.icon; return (
          <div key={it.title} className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}` }}>
            <span className="flex items-center justify-center rounded-xl" style={{ width: 42, height: 42, background: `${it.color}1F` }}><Icon size={19} style={{ color: it.color }} /></span>
            <div className="flex-1"><p style={{ fontSize: 14, fontWeight: 600 }}>{it.title}</p><p style={{ fontSize: 12, color: colors.text.muted }}>{it.sub}</p></div>
            <button onClick={() => aiSay('Security', it.title, `${it.title}: this flow launches with the security module. I'll guide you step-by-step when it's live.`, it.color)} className="px-3.5 py-1.5 rounded-lg font-semibold" style={{ fontSize: 12, background: `${it.color}1F`, color: it.color, border: 'none', cursor: 'pointer' }}>{it.cta}</button>
          </div>); })}
      </div>
    </section>
  );
}

function HandbookView({ aiSay }: { aiSay: (t: string, ti: string, tx: string, c?: string) => void }) {
  const docs = [
    { title: 'What is EHB?', sub: 'Trust infrastructure across 38 industries' },
    { title: 'PSS · CRB · STL · DMO', sub: 'How the trust chain works' },
    { title: 'Franchise model', sub: '5 tiers · Online → Country' },
    { title: 'Becoming a seller', sub: 'List, verify, earn 70%' },
  ];
  return (
    <section className="flex flex-col gap-5">
      <PageHeading title="Handbook" sub="Everything you need to understand and use EHB." />
      <div className="grid sm:grid-cols-2 gap-3">
        {docs.map((d) => (
          <button key={d.title} onClick={() => aiSay('Handbook', d.title, `${d.sub}. Ask me anything about “${d.title}” and I'll explain in simple terms.`, '#60A5FA')} className="flex items-center gap-3 p-4 rounded-2xl text-left" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}`, cursor: 'pointer' }}>
            <span className="flex items-center justify-center rounded-xl" style={{ width: 40, height: 40, background: '#60A5FA1F' }}><BookOpen size={18} style={{ color: '#60A5FA' }} /></span>
            <div className="flex-1"><p style={{ fontSize: 13.5, fontWeight: 600 }}>{d.title}</p><p style={{ fontSize: 11.5, color: colors.text.muted }}>{d.sub}</p></div>
            <ChevronRight size={16} style={{ color: colors.text.muted }} />
          </button>
        ))}
      </div>
    </section>
  );
}

function HelpView({ aiSay }: { aiSay: (t: string, ti: string, tx: string, c?: string) => void }) {
  return (
    <section className="flex flex-col gap-5">
      <PageHeading title="Help & Support" sub="We're here to help — chat with EHB AI or reach the team." />
      <div className="grid sm:grid-cols-2 gap-4">
        <button onClick={() => aiSay('Support', 'EHB AI', 'I can help with verification, selling, wallet, STL and more. Type your question in the box below.')} className="flex items-center gap-3 p-5 rounded-2xl text-left" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}`, cursor: 'pointer' }}>
          <span className="flex items-center justify-center rounded-xl" style={{ width: 44, height: 44, background: `${colors.accent.purple}1F` }}><Sparkles size={20} style={{ color: colors.accent.DEFAULT }} /></span>
          <div><p style={{ fontSize: 14, fontWeight: 700 }}>Ask EHB AI</p><p style={{ fontSize: 12, color: colors.text.muted }}>Instant answers, 24/7</p></div>
        </button>
        <a href="mailto:support@ehb.com" className="flex items-center gap-3 p-5 rounded-2xl" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}`, textDecoration: 'none' }}>
          <span className="flex items-center justify-center rounded-xl" style={{ width: 44, height: 44, background: '#60A5FA1F' }}><MessageCircle size={20} style={{ color: '#60A5FA' }} /></span>
          <div><p style={{ fontSize: 14, fontWeight: 700, color: colors.text.primary }}>Contact Support</p><p style={{ fontSize: 12, color: colors.text.muted }}>support@ehb.com</p></div>
        </a>
      </div>
    </section>
  );
}

/* ─── Toggle panels ─── */
function UserTypesPanel() {
  return (
    <div className="mt-5 rounded-3xl p-6" style={{ background: PANEL, border: `1px solid ${colors.border.subtle}` }}>
      <SectionTitle title="EHB User Types" right="10 types · 9 public + Admin" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {USER_TYPES.map((u) => { const Icon = u.icon; return (
          <div key={u.name} className="relative flex flex-col gap-2.5 p-4 rounded-2xl" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}` }}>
            <div className="flex items-center justify-between"><span className="flex items-center justify-center rounded-xl" style={{ width: 38, height: 38, background: `${u.color}1F` }}><Icon size={18} style={{ color: u.color }} /></span><span style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '.06em', color: colors.text.muted }} className="uppercase">{u.pillar}</span></div>
            <div><p style={{ fontSize: 13, fontWeight: 700, color: colors.text.primary, lineHeight: 1.2 }}>{u.name}</p>{u.note && <p style={{ fontSize: 10.5, color: u.color }}>{u.note}</p>}</div>
            <div className="flex items-center gap-1.5 mt-auto flex-wrap">
              <span className="px-1.5 py-0.5 rounded-md" style={{ fontSize: 10, fontWeight: 600, background: CARD2, color: colors.text.secondary }}>PSS L{u.pss}</span>
              <span className="px-1.5 py-0.5 rounded-md" style={{ fontSize: 10, fontWeight: 700, background: `${colors.accent.purple}22`, color: colors.accent.DEFAULT }}>STL L{u.stl}</span>
              <span className="px-1.5 py-0.5 rounded-md" style={{ fontSize: 10, fontWeight: 600, background: `${TEAL}1F`, color: TEAL }}>~L{u.typ}</span>
            </div>
          </div>); })}
      </div>
      <p style={{ fontSize: 11.5, color: colors.text.muted }} className="mt-3">PSS L# = minimum identity gate · STL L# = minimum trust level · ~L# = typical realistic level.</p>
    </div>
  );
}
function DashboardsPanel() {
  return (
    <div className="mt-5 rounded-3xl p-6" style={{ background: PANEL, border: `1px solid ${colors.border.subtle}` }}>
      <SectionTitle title="EHB Dashboards" right={`${DASH_COUNT.live} live · ${DASH_COUNT.building} building · ${DASH_COUNT.planned}+ planned`} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {DASHBOARDS.map((d) => { const Icon = d.icon;
          const map = { live: { c: TEAL, label: 'LIVE' }, building: { c: '#F59E0B', label: 'BUILDING' }, planned: { c: colors.text.muted, label: 'PLANNED' } } as const;
          const s = map[d.status as keyof typeof map];
          return (
            <div key={d.name} className="flex items-center gap-3 p-4 rounded-2xl" style={{ background: colors.bg.card, border: `1px solid ${colors.border.subtle}` }}>
              <span className="flex items-center justify-center rounded-xl flex-shrink-0" style={{ width: 40, height: 40, background: `${s.c}1F` }}><Icon size={19} style={{ color: s.c }} /></span>
              <div className="flex-1 min-w-0"><p style={{ fontSize: 13, fontWeight: 600, color: colors.text.primary }} className="truncate">{d.name}</p><p style={{ fontSize: 11, color: colors.text.muted }} className="truncate">{d.desc}</p></div>
              <span className="px-2 py-0.5 rounded-full flex-shrink-0" style={{ fontSize: 9.5, fontWeight: 700, color: s.c, background: `${s.c}1F` }}>{s.label}</span>
            </div>); })}
      </div>
    </div>
  );
}

/* ─── Shared helpers ─── */
function PageHeading({ title, sub }: { title: string; sub: string }) {
  return (<div><h1 style={{ fontSize: 22, fontWeight: 800, color: colors.text.primary }}>{title}</h1><p style={{ fontSize: 13, color: colors.text.muted }} className="mt-1">{sub}</p></div>);
}
function SectionTitle({ title, right, inline }: { title: string; right?: string; inline?: boolean }) {
  return (<div className={`flex items-center justify-between ${inline ? '' : 'mb-4'}`}><h2 style={{ fontSize: 16, fontWeight: 700, color: colors.text.primary }}>{title}</h2>{right && <span style={{ fontSize: 12, color: colors.text.muted }}>{right}</span>}</div>);
}
function ProgressRing({ value, max }: { value: number; max: number }) {
  const pct = value / max, r = 26, c = 2 * Math.PI * r;
  return (<svg width={64} height={64} viewBox="0 0 64 64"><circle cx="32" cy="32" r={r} fill="none" stroke="#23243A" strokeWidth="6" /><circle cx="32" cy="32" r={r} fill="none" stroke="#7C6EFF" strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} transform="rotate(-90 32 32)" /><text x="32" y="37" textAnchor="middle" fontSize="15" fontWeight="800" fill="#C4B5FD">{value}</text></svg>);
}
function StatusRow({ label, ok }: { label: string; ok?: boolean }) {
  return (<div className="flex items-center justify-between"><span style={{ fontSize: 12.5, color: colors.text.secondary }}>{label}</span><span className="inline-flex items-center gap-1" style={{ fontSize: 11, fontWeight: 600, color: ok ? TEAL : colors.text.muted }}><span style={{ width: 7, height: 7, borderRadius: 99, background: ok ? TEAL : colors.text.muted }} />{ok ? 'Verified' : 'Pending'}</span></div>);
}
function EmptyState({ icon: Icon, text, cta, color, onClick }: { icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>; text: string; cta: string; color: string; onClick?: () => void }) {
  return (<div className="flex flex-col items-center justify-center text-center py-7 rounded-2xl" style={{ background: CARD2, border: `1px dashed ${colors.border.medium}` }}><span className="flex items-center justify-center rounded-full mb-3" style={{ width: 44, height: 44, background: `${color}1F` }}><Icon size={20} style={{ color }} /></span><p style={{ fontSize: 12.5, color: colors.text.secondary }} className="mb-3">{text}</p><button onClick={onClick} className="px-3.5 py-1.5 rounded-lg font-semibold" style={{ fontSize: 12, background: `${color}1F`, color, border: 'none', cursor: 'pointer' }}>{cta}</button></div>);
}
function ActivityRow({ icon: Icon, color, title, time, last }: { icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>; color: string; title: string; time: string; last?: boolean }) {
  return (<div className="flex items-start gap-3 py-2.5" style={{ borderBottom: last ? 'none' : `1px solid ${colors.border.subtle}` }}><span className="flex items-center justify-center rounded-lg flex-shrink-0" style={{ width: 32, height: 32, background: `${color}1F` }}><Icon size={15} style={{ color }} /></span><div className="flex-1 min-w-0"><p style={{ fontSize: 13, fontWeight: 500, color: colors.text.primary }} className="truncate">{title}</p><p style={{ fontSize: 11, color: colors.text.muted }}>{time}</p></div></div>);
}
function PendingTask({ color, title, sub }: { color: string; title: string; sub: string }) {
  return (<div className="flex items-center gap-3 p-3.5 rounded-xl" style={{ background: CARD2 }}><span style={{ width: 9, height: 9, borderRadius: 99, background: color, flexShrink: 0 }} /><div className="flex-1 min-w-0"><p style={{ fontSize: 13, fontWeight: 600, color: colors.text.primary }}>{title}</p><p style={{ fontSize: 11.5, color: colors.text.muted }}>{sub}</p></div><ChevronRight size={16} style={{ color: colors.text.muted }} /></div>);
}
