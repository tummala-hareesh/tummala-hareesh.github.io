import { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { Learning } from './components/Learning';
import { Numbers } from './components/Numbers';
import { Products } from './components/Products';
import { SkillsProof } from './components/SkillsProof';
import type { Loaded, ProfileData, SiteFlags } from './data/loadProfile';
import { contactLinks, loadProfile, plain } from './data/loadProfile';

export const TOOL_URL = 'https://github.com/tummala-hareesh/profile-tiles';

export function Page({ data, flags, base = '/' }: { data: ProfileData; flags: SiteFlags; base?: string }) {
  const handle = data.profile.handle;
  useEffect(() => {
    document.title = `${data.profile.name} · ${data.profile.identities.map(plain).join(', ')}`;
  }, [data.profile]);
  return (
    <div className="page">
      <a className="skip" href="#main">Skip to content</a>
      <Hero profile={data.profile} links={contactLinks(data, flags)} />
      <main id="main">
        <Numbers stats={data.stats} />
        <Products projects={data.projects} base={base} />
        <Learning handle={handle} learning={data.learning} now={data.now} />
        <SkillsProof skills={data.skills} />
      </main>
      <footer className="footer">
        <p>🧩 This page is generated from one projects.yml. Want yours?</p>
        <a className="btn outline" href={TOOL_URL}>Read the guide →</a>
        <p className="muted small credit">
          Built with React and Vite, started from <a href="https://github.com/arifszn/gitprofile">gitprofile</a> by Ariful Alam (MIT).
        </p>
      </footer>
    </div>
  );
}

export default function App() {
  const [state, setState] = useState<Loaded | { error: string } | null>(null);
  useEffect(() => {
    loadProfile().then(setState, (e: Error) => setState({ error: e.message }));
  }, []);
  if (!state) return <p className="loading" role="status">Loading…</p>;
  if ('error' in state) return <p className="loading" role="alert">Sorry, this page could not load its data. {state.error}</p>;
  return <Page data={state.data} flags={state.flags} base={import.meta.env.BASE_URL} />;
}
