import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://sinach.vulnverse.in',
  integrations: [
    starlight({
      title: 'SINACH Studio',
			logo: { src: './src/assets/sinach-logo.svg', replacesTitle: true },
      description: 'API Security & Vulnerability Management Desktop Studio.',
      customCss: ['./src/styles/custom.css'],
      head: [
        {
          tag: 'script',
          content: "if (!localStorage.getItem('starlight-theme')) { localStorage.setItem('starlight-theme', 'dark'); document.documentElement.dataset.theme = 'dark'; }",
        },
      ],
      sidebar: [
        {
          label: 'Products',
          items: [
            { label: 'SINACH Studio', slug: 'products/sinach' },
            { label: 'Pricing (Free vs. Pro)', slug: 'pricing' },
          ],
        },
        {
          label: 'SINACH Docs',
          items: [
            { label: 'Installation Guide', slug: 'sinach/installation' },
            { label: 'Quickstart & Operation', slug: 'sinach/quickstart' },
            { label: 'Licensing & Activation', slug: 'sinach/licensing' },
            { label: 'Troubleshooting', slug: 'sinach/troubleshooting' },
            { label: 'Changelog', slug: 'sinach/changelog' },
          ],
        },
        {
          label: 'Legal & Support',
          items: [
            { label: 'Support', slug: 'support' },
            { label: 'Terms of Service', slug: 'terms' },
            { label: 'Privacy Policy', slug: 'privacy' },
            { label: 'Refund Policy', slug: 'refund' },
          ],
        },
      ],
    }),
  ],
});