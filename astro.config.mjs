// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: https://ten-ten-team.github.io/Website/
// Bei eigener Domain: site anpassen, base entfernen, public/CNAME anlegen.
export default defineConfig({
  site: 'https://ten-ten-team.github.io',
  base: '/Website',
  trailingSlash: 'always',
});
