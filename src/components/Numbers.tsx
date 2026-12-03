import type { Stats } from '../data/loadProfile';
import { visibleKpis, yearsFilled } from '../data/loadProfile';

const EMOJI: Record<string, string> = { contributions: '📈', pull_requests: '🔀', repos: '📦', live_products: '🚀' };

/** 01: KPI cards, repos per year and top languages, all from public GitHub activity. */
export function Numbers({ stats }: { stats?: Stats | null }) {
  const kpis = visibleKpis(stats);
  const years = yearsFilled(stats);
  const top = Math.max(1, ...years.map((y) => y.n));
  const langs = stats?.languages.slice(0, 5) ?? [];
  const most = langs[0]?.[1] ?? 1;
  return (
    <section aria-labelledby="numbers" className="section">
      <div className="section-head">
        <h2 id="numbers"><span className="n green">01</span> Builders KPIs</h2>
        {stats && <p className="mono muted small">as of {stats.as_of} · public activity</p>}
      </div>
      {!stats ? (
        <p className="muted">Numbers appear after the first stats refresh.</p>
      ) : (
        <>
          <div className="kpis">
            {kpis.map((k) => (
              <div key={k.key} className="panel kpi">
                <span className="kpi-v">{k.value}</span>
                <span className="muted small">{EMOJI[k.key] ?? ''} {k.label}</span>
              </div>
            ))}
          </div>
          <div className="two">
            <figure className="panel">
              <figcaption>🗓️ New public repos per year</figcaption>
              <div className="bars" role="img" aria-label={`New public repos per year: ${years.map((y) => `${y.year} ${y.n}`).join(', ')}`}>
                {years.map((y, i) => (
                  <div key={y.year} className="bar-col" aria-hidden="true">
                    <span className="small">{y.n}</span>
                    <span className={i === years.length - 1 ? 'bar now' : 'bar'} style={{ height: `${Math.max(2, Math.round((y.n / top) * 110))}px` }} />
                    <span className="muted small">'{y.year.slice(2)}</span>
                  </div>
                ))}
              </div>
            </figure>
            <figure className="panel">
              <figcaption>💻 Top languages (public repos)</figcaption>
              <ul className="langs">
                {langs.map(([name, n], i) => (
                  <li key={name}>
                    <span>{name}</span>
                    <span className="track"><span className={i === 0 ? 'fill now' : 'fill'} style={{ width: `${Math.round((n / most) * 100)}%` }} /></span>
                    <span className="muted">{n}</span>
                  </li>
                ))}
              </ul>
            </figure>
          </div>
        </>
      )}
    </section>
  );
}
