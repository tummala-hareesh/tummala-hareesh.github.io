import type { ProfileData } from '../data/loadProfile';

export const fixture: ProfileData = {
  profile: {
    name: 'Ada Example',
    handle: 'ada-example',
    headline: '👋 I make tools people use.',
    identities: ['📊 Data scientist', '🚀 Product builder'],
    about: 'Builder by habit.',
    links: { resume: '/resume.pdf', linkedin: 'https://www.linkedin.com/in/ada', email: 'mailto:ada@example.com' },
    site: 'https://ada-example.github.io',
  },
  projects: [
    { slug: 'tracker', name: 'tracker', emoji: '📋', status: 'live', tag: 'Full-stack', problem: 'Teams lose track.', what: 'A shared board.', stack: ['Python', 'HTMX'], skills: ['Web products'], live: 'https://tracker.example.com', code: 'https://github.com/ada-example/tracker', featured: true, tiles: { dark: 'tiles/tracker-dark-1.svg', light: 'tiles/tracker-light-1.svg' } },
    { slug: 'bingo', name: 'bingo', status: 'live', tag: 'Real-time', problem: 'Party games need one room.', what: 'Join by QR code.', stack: ['Node.js'], skills: ['Web products', 'Backend'], live: 'https://bingo.example.com', code: 'https://github.com/ada-example/bingo', wakes_slowly: true, tiles: { dark: 'tiles/bingo-dark-1.svg', light: 'tiles/bingo-light-1.svg' } },
    { slug: 'secret-app', name: 'secret-app', status: 'private', tag: 'Agents', problem: 'Ideas stall.', what: 'Agents build it.', stack: ['Python'], skills: ['Backend'], tiles: { dark: 'tiles/secret-app-dark-1.svg', light: 'tiles/secret-app-light-1.svg' } },
  ],
  skills: [
    { skill: 'Web products', projects: ['bingo', 'tracker'] },
    { skill: 'Backend', projects: ['bingo', 'secret-app'] },
  ],
  learning: [
    { when: '2026', what: 'LLM Zoomcamp', note: 'RAG and agents.', repo: 'llm-zoomcamp' },
    { when: '2024', what: 'DE Zoomcamp', note: 'Pipelines.' },
  ],
  now: ['Agents', 'Polars'],
  stats: {
    as_of: '2026-12-02',
    kpis: [
      { key: 'contributions', label: 'contributions in 2026', value: 609 },
      { key: 'pull_requests', label: 'pull requests in 2026', value: 0 },
      { key: 'repos', label: 'public repos', value: 26 },
      { key: 'live_products', label: 'products live today', value: 2 },
    ],
    per_year: { '2019': 3, '2021': 2, '2026': 7 },
    languages: [['Python', 9], ['HTML', 4]],
  },
};
