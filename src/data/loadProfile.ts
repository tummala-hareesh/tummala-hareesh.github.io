// Reads what profile-tiles wrote (data/profile.json) plus site flags (data/site.json).
// Pure helpers below turn it into what each section shows; they are unit-tested.

export type Status = 'live' | 'private' | 'source';

export interface Project {
  slug: string;
  name: string;
  emoji?: string;
  status: Status;
  tag: string;
  problem: string;
  what: string;
  stack: string[];
  skills: string[];
  live?: string;
  code?: string;
  wakes_slowly?: boolean;
  featured?: boolean;
  tiles: { dark: string; light: string };
}

export interface Kpi { key: string; label: string; value: number }

export interface Stats {
  as_of: string;
  kpis: Kpi[];
  per_year: Record<string, number>;
  languages: [string, number][];
}

export interface ProfileData {
  profile: {
    name: string;
    handle: string;
    headline: string;
    identities: string[];
    about?: string;
    links?: { resume?: string; linkedin?: string; email?: string };
    site?: string;
  };
  projects: Project[];
  skills: { skill: string; projects: string[] }[];
  learning: { when: string; what: string; note?: string; repo?: string }[];
  now: string[];
  stats?: Stats | null;
}

export interface SiteFlags { resume: boolean }

export interface Loaded { data: ProfileData; flags: SiteFlags }

export async function loadProfile(base = import.meta.env.BASE_URL, fetcher: typeof fetch = fetch): Promise<Loaded> {
  const get = async (name: string) => {
    const res = await fetcher(`${base}data/${name}`);
    if (!res.ok) throw new Error(`Could not load data/${name} (HTTP ${res.status}).`);
    return res.json();
  };
  const [data, flags] = await Promise.all([get('profile.json'), get('site.json').catch(() => ({ resume: false }))]);
  return { data, flags };
}

/** A zero says nothing, so it is hidden. */
export const visibleKpis = (s?: Stats | null): Kpi[] => (s ? s.kpis.filter((k) => k.value > 0).slice(0, 4) : []);

/** Years with no new repos still show, as empty bars, so the gaps are honest. */
export function yearsFilled(s?: Stats | null): { year: string; n: number }[] {
  if (!s) return [];
  const ys = Object.keys(s.per_year).map(Number);
  if (!ys.length) return [];
  const out = [];
  for (let y = Math.min(...ys); y <= Math.max(...ys); y++) out.push({ year: String(y), n: s.per_year[String(y)] ?? 0 });
  return out.slice(-8);
}

export interface ContactLink { label: string; href: string; primary?: boolean }

export function contactLinks(d: ProfileData, flags: SiteFlags): ContactLink[] {
  const l = d.profile.links ?? {};
  const out: ContactLink[] = [];
  if (l.resume && flags.resume) out.push({ label: 'Resume (PDF)', href: l.resume, primary: true });
  if (l.linkedin) out.push({ label: 'LinkedIn', href: l.linkedin });
  if (l.email) out.push({ label: 'Email me', href: l.email });
  out.push({ label: 'GitHub', href: `https://github.com/${d.profile.handle}` });
  return out;
}

export const STATUS_LABEL: Record<Status, string> = { live: 'live', private: 'private', source: 'open source' };

/** Learning entries link to a repo only when one is named (private repos are listed without one). */
export const repoUrl = (handle: string, repo?: string) => (repo ? `https://github.com/${handle}/${repo}` : undefined);

/** Identities without their leading emoji, for screen readers and the static (reduced-motion) line. */
export const plain = (s: string) => s.replace(/^[^\p{L}\p{N}]+/u, '').trim();
