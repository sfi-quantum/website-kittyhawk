// WordPress drafts (front matter `draft: true`) stay in the repo but never render
export const permalink = (data) => (data.draft ? false : data.permalink);
