# Portfolio site

The `<your-login>.github.io` portfolio page. It reads what [profile-tiles](https://github.com/tummala-hareesh/profile-tiles) writes
(`data/profile.json`, the stats inside it, and the colour-coded cards in `tiles/`) and shows:

1. a hero with the headline, rotating identities and contact buttons;
2. **01 Builders KPIs**: public GitHub numbers, repos per year and top languages;
3. **02 Products people use**: every project's card with live and code links;
4. **03 Always learning**: the timeline and what's being explored now;
5. **04 Skills, with proof**: each skill linked to the projects that prove it.

```bash
npm ci
npm run dev      # copies ../profile output into public/, then serves
npm test         # vitest + axe
npm run build    # dist/ for GitHub Pages
```

`scripts/sync-data.mjs` copies `../profile/data/profile.json` and the tiles it names into
`public/` (set `PROFILE_DIR` to read another folder). In CI the Pages workflow downloads the
same files from the public profile repo and sets `SKIP_SYNC=1`. The Resume button appears only
when `public/resume.pdf` exists.

Started from [arifszn/gitprofile](https://github.com/arifszn/gitprofile) (MIT, see `LICENSE`):
its Vite + React + TypeScript setup is kept; its GitHub-API cards, blog, Hotjar and Google
Analytics are removed, and the layout follows design artboard C.
