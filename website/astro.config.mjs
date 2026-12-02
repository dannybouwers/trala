import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightGitHubAlerts from 'starlight-github-alerts';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://trala.fyi',
  integrations: [
    starlight({
      title: 'TraLa',
      description:
        'A beautiful, self-updating dashboard for the services behind your Traefik reverse proxy.',
      logo: { src: './src/assets/gopher.svg', alt: 'TraLa' },
      favicon: '/_media/gopher.svg',
      plugins: [starlightGitHubAlerts()],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/dannybouwers/trala' },
      ],
      customCss: [
        './src/styles/global.css',
        '@fontsource/roboto/400.css',
        '@fontsource/roboto/500.css',
        '@fontsource/roboto/700.css',
        '@fontsource/roboto-slab/400.css',
        '@fontsource/roboto-slab/700.css',
      ],
      sidebar: [
        { slug: 'docs' },
        { slug: 'docs/setup' },
        { slug: 'docs/configuration' },
        { slug: 'docs/customization' },
        { slug: 'docs/icons' },
        { slug: 'docs/services' },
        { slug: 'docs/multi_host' },
        { slug: 'docs/grouping' },
        { slug: 'docs/manual_services' },
        { slug: 'docs/search' },
        { slug: 'docs/secure_traefik' },
        { slug: 'docs/development' },
      ],
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
