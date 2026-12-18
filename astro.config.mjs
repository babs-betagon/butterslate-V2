import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Brand rule: in every visible "Butterslate", the "slate" part is orange.
// Runs on the built HTML so it covers headings, body copy, the wordmark and the footer.
// Skips <title>, <head>, scripts, styles, form options, attributes, emails and URLs.
function brandSlate() {
  const word = /(?<![@\w./-])(butter)(slate)(?![\w-]|\.(?:com|in)\b)/gi;
  const skip = /^<(title|script|style|option|select|textarea|head)\b/i;
  const transform = (html) => {
    const body = html.indexOf('<body');
    if (body === -1) return html;
    const head = html.slice(0, body);
    const parts = html.slice(body).split(/(<[^>]+>)/);
    let skipping = null;
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      if (p.startsWith('<')) {
        const open = p.match(skip);
        if (open && !p.startsWith('</')) skipping = open[1].toLowerCase();
        else if (skipping && p.toLowerCase().startsWith('</' + skipping)) skipping = null;
        continue;
      }
      if (!skipping && p) parts[i] = p.replace(word, '$1<span class="bs-slate">$2</span>');
    }
    return head + parts.join('');
  };
  const walk = async (dir) => {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) await walk(p);
      else if (e.name.endsWith('.html')) await writeFile(p, transform(await readFile(p, 'utf8')));
    }
  };
  return { name: 'brand-slate', hooks: { 'astro:build:done': async ({ dir }) => walk(fileURLToPath(dir)) } };
}

export default defineConfig({
  site: 'https://www.butterslate.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // List the exact URLs the site serves (no trailing slash), so Google never meets a redirect.
      serialize(item) {
        const url = new URL(item.url);
        if (url.pathname !== '/') url.pathname = url.pathname.replace(/\/$/, '');
        item.url = url.href;
        item.lastmod = new Date().toISOString();
        item.changefreq = url.pathname === '/' ? 'weekly' : 'monthly';
        item.priority = url.pathname === '/' ? 1.0 : url.pathname.split('/').length > 2 ? 0.7 : 0.8;
        return item;
      },
    }),
    brandSlate(),
  ],
});
