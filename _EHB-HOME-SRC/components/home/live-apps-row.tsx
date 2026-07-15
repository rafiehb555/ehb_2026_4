/**
 * LiveAppsRow — direct integration with the running EHB V1-001 apps.
 * Clicking a department opens its live running app (separate ports).
 * Added 2026-07-03 per founder request.
 */
import { EHB_APPS, EHB_ADMIN } from '@/lib/ehb-apps';

export function LiveAppsRow() {
  return (
    <section className="mx-auto px-3 py-6 sm:px-5 lg:px-8 xl:px-12 2xl:px-16 3xl:px-24">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-amber sm:text-xs">Direct integration · EHB V1</div>
          <h2 className="mt-1 text-xl font-bold sm:text-2xl">EHB Departments — open the live app</h2>
          <p className="mt-0.5 text-xs text-white/55">Click a department to open its running app. Admin Panel connects to the Backoffice.</p>
        </div>
        <a
          href={EHB_ADMIN.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-chip px-3.5 py-2 text-xs font-bold transition hover:-translate-y-0.5"
          style={{ background: 'linear-gradient(135deg,#F0A030,#B4700F)', color: '#2A1800', border: '1px solid rgba(240,160,48,0.6)', boxShadow: '0 4px 12px rgba(240,160,48,0.3)' }}
        >
          🛠️ Admin Panel →
        </a>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
        {[...EHB_APPS, EHB_ADMIN].map((a) => (
          <a
            key={a.key}
            href={a.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-start gap-2 rounded-card border p-4 transition hover:-translate-y-0.5"
            style={{
              background: a.admin ? 'linear-gradient(160deg, rgba(240,160,48,0.14), transparent 80%)' : 'rgba(19,22,42,0.6)',
              borderColor: a.admin ? 'rgba(240,160,48,0.5)' : 'rgba(255,255,255,0.08)',
            }}
          >
            <div
              className="flex h-11 w-11 items-center justify-center rounded-card text-2xl"
              style={{ background: a.admin ? 'rgba(240,160,48,0.22)' : 'rgba(123,110,246,0.15)' }}
            >
              {a.icon}
            </div>
            <div className="min-w-0">
              <div className={`truncate text-sm font-bold ${a.admin ? 'text-amber' : 'text-white'}`}>{a.label}</div>
              <div className="truncate text-[10px] text-white/45">{a.note}</div>
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[10px] text-white/40">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#2BBFA0', boxShadow: '0 0 6px #2BBFA0' }} />
              <span className="tabular-nums">{a.url.replace('http://localhost', ':')}</span>
              <span className="ml-auto font-semibold text-white/60 group-hover:text-white">Open →</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
