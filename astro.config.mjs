import { defineConfig, envField } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import prism from 'rehype-prism-plus';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://reddine.github.io',
  markdown: { syntaxHighlight: false, processor: unified({ rehypePlugins: [prism] }) },
  vite: { plugins: [tailwindcss()] },
  env: {
    schema: {
      // Optional: raises the GitHub API rate limit when fetching project stars at build time
      OCTOKIT_GITHUB_AUTH_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});
