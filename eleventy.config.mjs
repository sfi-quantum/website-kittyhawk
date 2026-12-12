export default function (eleventyConfig) {
  eleventyConfig.ignores.add('README.md');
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
