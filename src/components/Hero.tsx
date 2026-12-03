import type { ContactLink, ProfileData } from '../data/loadProfile';
import { plain } from '../data/loadProfile';

/** Headline, rotating identities (static under reduced motion), about and contact buttons. */
export function Hero({ profile, links }: { profile: ProfileData['profile']; links: ContactLink[] }) {
  const ids = profile.identities;
  const step = 2; // seconds each identity stays
  const period = ids.length * step;
  const share = 100 / ids.length;
  return (
    <header className="hero">
      <div className="hero-top">
        <img className="avatar" src={`https://github.com/${profile.handle}.png?size=160`} alt={`Photo of ${profile.name}`} width={80} height={80} />
        <p className="mono muted">$ whoami → {profile.handle} ({profile.name})</p>
      </div>
      <h1>{profile.headline}</h1>
      <style>{`@keyframes ids{0%{opacity:0;transform:translateY(6px)}${(share * 0.1).toFixed(2)}%,${(share * 0.85).toFixed(2)}%{opacity:1;transform:none}${share.toFixed(2)}%,100%{opacity:0}}`}</style>
      <p className="identities">
        <span className="sr-only">{ids.map(plain).join(', ')}</span>
        {ids.map((id, i) => (
          <span key={id} aria-hidden="true" className={`identity c${i % 3}`}
            style={{ animation: `ids ${period}s ${i * step}s infinite` }}>{id}</span>
        ))}
        <span aria-hidden="true" className="identities-static">{ids.join(' · ')}</span>
      </p>
      {profile.about && <p className="about">{profile.about}</p>}
      <nav aria-label="Contact" className="buttons">
        {links.map((l) => (
          <a key={l.label} href={l.href} className={l.primary ? 'btn primary' : 'btn'}>{l.label}</a>
        ))}
      </nav>
    </header>
  );
}
