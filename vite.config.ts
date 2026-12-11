import { defineConfig, type Plugin } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { marked } from 'marked';

/** Blog posts: Markdown with a simple "key: value" front matter, compiled to HTML at build time. */
function markdownPosts(): Plugin {
  return {
    name: 'prisma-markdown-posts',
    enforce: 'pre',
    transform(source, id) {
      if (!id.endsWith('.md')) return;
      const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source);
      if (!match) throw new Error(`${id}: o post precisa começar com um bloco --- de metadados.`);
      const meta: Record<string, string> = {};
      for (const line of match[1].split(/\r?\n/)) {
        const field = /^(\w+):\s*(.*)$/.exec(line.trim());
        if (field) meta[field[1]] = field[2].replace(/^["']|["']$/g, '');
      }
      const body = match[2];
      const html = marked.parse(body, { async: false, gfm: true });
      const words = body.split(/\s+/).filter(Boolean).length;
      return { code: `export const meta=${JSON.stringify(meta)};export const html=${JSON.stringify(html)};export const words=${words};`, map: null };
    },
  };
}

export default defineConfig({ plugins: [markdownPosts(), tailwindcss()], esbuild: { jsx: 'automatic' }, server: {
  proxy: { '/api/demo': 'http://127.0.0.1:5187' },
  // Never serve backend source, the session database, or private configuration.
  fs: { deny: ['.env', '.env.*', '**/.git/**', '**/server/**', '**/.local-demo/**', '**/.tools/**', '**/*.{crt,pem,key}'] }
} });
