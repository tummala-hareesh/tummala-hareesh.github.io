import type { ProfileData } from '../data/loadProfile';
import { repoUrl } from '../data/loadProfile';

/** 03: courses and notes, newest first, plus what is being explored now. */
export function Learning({ handle, learning, now }: { handle: string; learning: ProfileData['learning']; now: string[] }) {
  return (
    <section aria-labelledby="learning" className="section">
      <h2 id="learning"><span className="n purple">03</span> Always learning</h2>
      <div className="learn">
        <ol className="timeline">
          {learning.map((e) => {
            const url = repoUrl(handle, e.repo);
            return (
              <li key={`${e.when}-${e.what}`}>
                <span className="mono muted small">{e.when}</span>
                <span>{url ? <a href={url}>{e.what}</a> : <strong>{e.what}</strong>} {e.note}</span>
              </li>
            );
          })}
        </ol>
        {now.length > 0 && (
          <aside className="panel" aria-labelledby="now">
            <h3 id="now">🔭 Now exploring</h3>
            <ul className="chips">{now.map((t) => <li key={t} className="chip purple">{t}</li>)}</ul>
          </aside>
        )}
      </div>
    </section>
  );
}
