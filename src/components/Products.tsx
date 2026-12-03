import type { Project } from '../data/loadProfile';
import { STATUS_LABEL } from '../data/loadProfile';

/** 02: every project as its colour-coded card (the same SVG as the README), with live and code links. */
export function Products({ projects, base }: { projects: Project[]; base: string }) {
  return (
    <section aria-labelledby="products" className="section">
      <div className="section-head">
        <h2 id="products"><span className="n blue">02</span> Products people use</h2>
        <p className="muted small">🎯 the challenge, 💡 the solution and ⚙️ the stack, with screenshots</p>
      </div>
      <div className="cards">
        {projects.map((p) => (
          <article key={p.slug} id={`project-${p.slug}`} className="card" aria-labelledby={`name-${p.slug}`}>
            <h3 id={`name-${p.slug}`} className="sr-only">{p.emoji ? `${p.emoji} ` : ''}{p.name} ({STATUS_LABEL[p.status]})</h3>
            <img src={`${base}${p.tiles.dark}`} width={400} loading="lazy"
              alt={`${p.name}. Challenge: ${p.problem} Solution: ${p.what} Stack: ${p.stack.join(', ')}.`} />
            <div className="card-actions">
              {p.live && <a className="btn go" href={p.live} aria-label={`Try ${p.name} live`}>Try it live ↗</a>}
              {p.code && <a className="btn" href={p.code} aria-label={`${p.name} code on GitHub`}>Code</a>}
              {!p.live && !p.code && <span className="muted small">🔒 Private project: happy to demo it on request.</span>}
              {p.wakes_slowly && <span className="muted small">⏳ Free hosting: may take about 30 s to wake.</span>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
