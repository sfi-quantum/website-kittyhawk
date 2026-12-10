export default function (eleventyConfig) {
  eleventyConfig.ignores.add('README.md');
  // layout comes from the per-directory *.json data files
  eleventyConfig.addPassthroughCopy({ images: 'images', files: 'files', fonts: 'fonts' });
  eleventyConfig.addPassthroughCopy('styles.css');
  // WordPress drafts (front matter `draft: true`) are excluded by _data/eleventyComputed.js
  eleventyConfig.addFilter('readableDate', (d) =>
    d ? new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '');
}
