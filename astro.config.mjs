// @ts-check
import { defineConfig, envField, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

// Canonical URL of the site, used for canonical links, Open Graph URLs, the sitemap and robots.txt.
// It comes from SITE_URL, or else from Vercel's production domain. Without either, those are left out.
const env = { ...loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), ''), ...process.env };
const rawSite = env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
const site = rawSite ? rawSite.replace(/\/+$/, '') : undefined;

const latin = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const latinExt = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';

/** @param {number} weight */
const variants = (weight) =>
  [
    { src: [`./src/assets/fonts/sour-gummy-latin-${weight}-normal.woff2`], unicodeRange: [latin] },
    { src: [`./src/assets/fonts/sour-gummy-latin-ext-${weight}-normal.woff2`], unicodeRange: [latinExt] },
  ].map((v) => ({ ...v, weight, style: 'normal' }));

// https://astro.build/config
export default defineConfig({
  site,
  // One URL per page, without a trailing slash; pairs with `cleanUrls` and `trailingSlash: false` in vercel.json.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: site ? [sitemap()] : [],
  // Personal details live in `.env` (see `.env.example`). All fields are optional:
  // a missing value simply hides the related content.
  env: {
    schema: {
      PUBLIC_LOCATION: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_EMAIL: envField.string({ context: 'client', access: 'public', optional: true, includes: '@' }),
      PUBLIC_GITHUB_URL: envField.string({ context: 'client', access: 'public', optional: true, url: true }),
      PUBLIC_INSTAGRAM_URL: envField.string({ context: 'client', access: 'public', optional: true, url: true }),
      PUBLIC_TIKTOK_URL: envField.string({ context: 'client', access: 'public', optional: true, url: true }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Sour Gummy',
      cssVariable: '--font-sour-gummy',
      fallbacks: ['system-ui', 'sans-serif'],
      options: { variants: [...variants(500), ...variants(700)] },
    },
  ],
});
