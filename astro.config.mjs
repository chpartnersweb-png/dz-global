// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL?.trim() || undefined,
  integrations: [icon()],
  devToolbar: { enabled: false },
});
