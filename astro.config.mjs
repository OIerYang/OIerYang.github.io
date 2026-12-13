import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkDirective from 'remark-directive';
import { visit } from 'unist-util-visit';

/**
 * Remark plugin: turn :::directive blocks into styled HTML.
 *
 * Supported (Luogu-like):
 *   :::collapse[标题]          (collapsible, closed by default)
 *   :::collapse{open title="标题"}
 *   :::details[标题] / :::fold[标题] (aliases)
 *   :::info[标题] / :::success / :::warning / :::error / ...  (collapsible admonitions)
 *   :::info[标题]{open}        (open by default)
 *
 * Luogu admonition types (info/success/warning/error etc.) are rendered as
 * collapsible colored blocks, matching Luogu's behavior.
 */
function remarkLuoguDirectives() {
  return (tree) => {
    visit(tree, (node) => {
      if (
        node.type !== 'containerDirective' &&
        node.type !== 'leafDirective' &&
        node.type !== 'textDirective'
      ) {
        return;
      }

      const name = node.name;
      const data = node.data || (node.data = {});
      const attrs = node.attributes || {};

      // Extract a label: either [bracketed label] in children, or title attr
      let label = attrs.title || null;
      if (!label && node.children && node.children.length > 0) {
        const first = node.children[0];
        if (first.data && first.data.directiveLabel) {
          // collect text from label paragraph
          label = first.children
            .map((c) => (c.type === 'text' ? c.value : (c.type === 'inlineMath' ? `$${c.value}$` : '')))
            .join('');
          // remove the label node from children
          node.children.shift();
        }
      }

      const isCollapsible = name === 'collapse' || name === 'details' || name === 'fold';
      // Luogu foldable colored blocks (collapsible by default, support {open}).
      const luoguFoldableTypes = ['info', 'success', 'warning', 'error', 'danger'];
      const isLuoguFoldable = luoguFoldableTypes.includes(name);
      // Other admonition-style blocks (non-collapsible).
      const admonitionTypes = ['note', 'tip', 'caution', 'important', 'question', 'example'];
      const isAdmonition = admonitionTypes.includes(name);

      if (isCollapsible) {
        const title = label || attrs.title || '展开 / 折叠';
        const open = attrs.open === true || attrs.open === 'true' || attrs.open === '';
        data.hName = 'details';
        data.hProperties = {
          class: 'collapse-block',
          ...(open ? { open: true } : {}),
        };
        // Prepend a summary node
        node.children.unshift({
          type: 'paragraph',
          data: {
            hName: 'summary',
            hProperties: { class: 'collapse-summary' },
            directiveLabel: true,
          },
          children: [{ type: 'text', value: title }],
        });
        return;
      }

      if (isLuoguFoldable) {
        const defaultLabels = {
          info: '信息',
          success: '完成',
          warning: '警告',
          error: '错误',
          danger: '危险',
        };
        const title = label || attrs.title || defaultLabels[name] || name;
        const open = attrs.open === true || attrs.open === 'true' || attrs.open === '';
        // Luogu-style: these are collapsible colored blocks.
        data.hName = 'details';
        data.hProperties = {
          class: `collapse-block admonition admonition-${name}`,
          ...(open ? { open: true } : {}),
        };
        node.children.unshift({
          type: 'paragraph',
          data: {
            hName: 'summary',
            hProperties: { class: 'collapse-summary admonition-title' },
            directiveLabel: true,
          },
          children: [{ type: 'text', value: title }],
        });
        return;
      }

      if (isAdmonition) {
        const defaultLabels = {
          note: '笔记',
          tip: '提示',
          caution: '注意',
          important: '重要',
          question: '问题',
          example: '示例',
        };
        const title = label || attrs.title || defaultLabels[name] || name;
        data.hName = 'div';
        data.hProperties = {
          class: `admonition admonition-${name}`,
        };
        node.children.unshift({
          type: 'paragraph',
          data: {
            hName: 'p',
            hProperties: { class: 'admonition-title' },
          },
          children: [{ type: 'text', value: title }],
        });
        return;
      }

      // Fallback: render as a generic container div
      data.hName = 'div';
      data.hProperties = { class: `directive directive-${name}` };
    });
  };
}

// ---------------------------------------------------------------------------
// Site config
// - Dev server runs at / so the local preview works out of the box.
// - Production build uses REPO_BASE below.
// - For a user site (https://oieryang.github.io/) keep REPO_BASE as '/'.
// - For a project site (https://oieryang.github.io/<repo>/) set REPO_BASE to '/<repo>/'.
// ---------------------------------------------------------------------------
const SITE = 'https://oieryang.github.io';
const REPO_BASE = '/';
const isDev = process.argv.includes('dev');
const BASE = isDev ? '/' : REPO_BASE;

export default defineConfig({
  site: SITE,
  base: BASE,
  integrations: [sitemap()],
  server: {
    host: '0.0.0.0',
    port: 4321,
    // Allow the sandbox preview host (*.e2b.app) in dev.
    allowedHosts: true,
  },
  vite: {},
  markdown: {
    remarkPlugins: [remarkMath, remarkDirective, remarkLuoguDirectives],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: false,
    },
  },
});
