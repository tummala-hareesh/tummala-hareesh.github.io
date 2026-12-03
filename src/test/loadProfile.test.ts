import { contactLinks, loadProfile, plain, repoUrl, visibleKpis, yearsFilled } from '../data/loadProfile';
import { fixture } from './fixture';

const ok = (body: unknown) => Promise.resolve(new Response(JSON.stringify(body), { status: 200 }));

describe('loadProfile', () => {
  it('reads profile.json and site.json under the base path', async () => {
    const seen: string[] = [];
    const fetcher = ((url: string) => { seen.push(url); return ok(url.endsWith('site.json') ? { resume: true } : fixture); }) as typeof fetch;
    const { data, flags } = await loadProfile('/base/', fetcher);
    expect(seen.sort()).toEqual(['/base/data/profile.json', '/base/data/site.json']);
    expect(data.profile.handle).toBe('ada-example');
    expect(flags.resume).toBe(true);
  });

  it('says which file failed', async () => {
    const fetcher = (() => Promise.resolve(new Response('', { status: 404 }))) as typeof fetch;
    await expect(loadProfile('/', fetcher)).rejects.toThrow('data/profile.json (HTTP 404)');
  });

  it('treats a missing site.json as no resume', async () => {
    const fetcher = ((url: string) => (url.endsWith('site.json') ? Promise.resolve(new Response('', { status: 404 })) : ok(fixture))) as typeof fetch;
    expect((await loadProfile('/', fetcher)).flags.resume).toBe(false);
  });
});

describe('helpers', () => {
  it('hides zero KPIs', () => {
    expect(visibleKpis(fixture.stats).map((k) => k.key)).toEqual(['contributions', 'repos', 'live_products']);
    expect(visibleKpis(null)).toEqual([]);
  });

  it('fills years with no repos', () => {
    expect(yearsFilled(fixture.stats).map((y) => `${y.year}:${y.n}`)).toEqual(
      ['2019:3', '2020:0', '2021:2', '2022:0', '2023:0', '2024:0', '2025:0', '2026:7'].slice(-8),
    );
  });

  it('shows Resume only when the PDF exists, and always GitHub', () => {
    expect(contactLinks(fixture, { resume: false }).map((l) => l.label)).toEqual(['LinkedIn', 'Email me', 'GitHub']);
    expect(contactLinks(fixture, { resume: true })[0]).toEqual({ label: 'Resume (PDF)', href: '/resume.pdf', primary: true });
  });

  it('links learning only when a repo is named', () => {
    expect(repoUrl('ada', 'x')).toBe('https://github.com/ada/x');
    expect(repoUrl('ada')).toBeUndefined();
  });

  it('strips a leading emoji', () => {
    expect(plain('📊 Data scientist')).toBe('Data scientist');
    expect(plain('🔭 Technology enthusiast')).toBe('Technology enthusiast');
  });
});
