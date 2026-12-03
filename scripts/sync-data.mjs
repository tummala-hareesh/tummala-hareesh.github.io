// Copies profile-tiles output into public/ so the site can fetch it at runtime.
// Source: $PROFILE_DIR (default ../profile). CI downloads the same files from the public
// profile repo instead and sets SKIP_SYNC=1. Also records whether public/resume.pdf exists,
// so the site never shows a Resume button that would 404.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const pub = resolve(here, '..', 'public');
const src = resolve(here, '..', process.env.PROFILE_DIR || '../profile');

if (!process.env.SKIP_SYNC) {
  const profile = join(src, 'data', 'profile.json');
  if (!existsSync(profile)) {
    console.error(`sync-data: ${profile} not found. Run profile-tiles first, or set PROFILE_DIR.`);
    process.exit(1);
  }
  rmSync(join(pub, 'tiles'), { recursive: true, force: true });
  mkdirSync(join(pub, 'data'), { recursive: true });
  mkdirSync(join(pub, 'tiles'), { recursive: true });
  cpSync(profile, join(pub, 'data', 'profile.json'));
  const data = JSON.parse(readFileSync(profile, 'utf8'));
  for (const p of data.projects) {
    for (const t of Object.values(p.tiles)) cpSync(join(src, t), join(pub, t));
  }
}
const flags = { resume: existsSync(join(pub, 'resume.pdf')) };
mkdirSync(join(pub, 'data'), { recursive: true });
writeFileSync(join(pub, 'data', 'site.json'), JSON.stringify(flags) + '\n');
console.log(`sync-data: ok${process.env.SKIP_SYNC ? ' (skipped copy)' : ''}; resume: ${flags.resume}`);
