// Media links (photos, PDFs, audio/video, archives) open in a new tab by default;
// other links keep normal browser behavior.
const MEDIA_HREF = /\.(jpe?g|png|gif|svg|webp|avif|pdf|mp3|m4a|wav|ogg|mp4|webm|mov|zip)([?#]|$)/i;
const isMedia = (href) => MEDIA_HREF.test((href || '').split(/[?#]/)[0]);
// shortcut: matches double-quoted href only, as all site content uses; widen the pattern if single-quoted HTML ever appears
const tabMediaAnchors = (html) => html.replace(/<a\b[^>]*\bhref="([^"]+)"[^>]*>/gi, (tag, href) =>
  !/\btarget=/i.test(tag) && isMedia(href) ? `${tag.slice(0, -1)} target="_blank" rel="noopener">` : tag);

export default function (eleventyConfig) {
  eleventyConfig.ignores.add('README.md');
  // Applies the new-tab default to Markdown links and to raw-HTML anchors (figure/figure
  // galleries, tables) where Markdown link syntax can't be used without breaking rendering
  eleventyConfig.amendLibrary('md', (md) => {
    md.core.ruler.after('inline', 'media-new-tab', (state) => {
      for (const token of state.tokens) {
        if (token.type === 'html_block') {
          token.content = tabMediaAnchors(token.content);
        } else if (token.type === 'inline') {
          for (const child of token.children || []) {
            if (child.type === 'link_open' && isMedia(child.attrGet('href'))) {
              child.attrSet('target', '_blank');
              child.attrSet('rel', 'noopener');
            } else if (child.type === 'html_inline') {
              child.content = tabMediaAnchors(child.content);
            }
          }
        }
      }
    });
    // Heading ids via a trailing {#id} suffix (markdown-it-anchor convention), so in-page
    // anchors can sit on Markdown headings instead of raw <span> tags.
    // shortcut: only a plain-text suffix is recognized; {#id} after inline markup stays literal
    md.core.ruler.after('inline', 'heading-ids', (state) => {
      const suffix = /\s*\{#([\w-]+)\}\s*$/;
      for (let i = 0; i < state.tokens.length - 1; i++) {
        if (state.tokens[i].type !== 'heading_open') continue;
        const inline = state.tokens[i + 1];
        const kids = inline.type === 'inline' ? inline.children : null;
        const last = kids && kids[kids.length - 1];
        const m = last && last.type === 'text' && last.content.match(suffix);
        if (!m) continue;
        state.tokens[i].attrSet('id', m[1]);
        last.content = last.content.replace(suffix, '');
        inline.content = inline.content.replace(suffix, '');
      }
    });
  });
  // layout comes from the per-directory *.json data files
  eleventyConfig.addPassthroughCopy({ files: 'files', fonts: 'fonts' });
  eleventyConfig.addPassthroughCopy('styles.css');
  // WordPress drafts (front matter `draft: true`) are excluded by _data/eleventyComputed.js
  // date-only YAML = UTC midnight: render in UTC so the written day shows; US Eastern would roll it back one day
  eleventyConfig.addFilter('readableDate', (d) =>
    d ? new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : '');
  // Archives blog listing: pages up to two levels under /archives/, newest first (nested galleries like the UNC-TV decades are linked from their parent, not listed)
  eleventyConfig.addCollection('archives', (collection) =>
    collection.getAll()
      .filter((p) => typeof p.url === 'string' && p.url.startsWith('/archives/') && p.url !== '/archives/'
        && p.url.replace('/archives/', '').split('/').filter(Boolean).length <= 2)
      .sort((a, b) => (b.data.date || 0) - (a.data.date || 0)));
  // Content categories only — hide the structural "post" tag from display
  eleventyConfig.addFilter('contentTags', (tags) => (tags || []).filter((t) => t !== 'post').join(', '));
}
