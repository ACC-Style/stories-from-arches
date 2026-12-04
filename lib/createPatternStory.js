/**
 * Optional helper for future stories. Prefer a literal `export default { … }`
 * in each `*.stories.js` so Storybook’s CSF indexer can parse the meta object.
 */
export function patternDocsSource(html) {
  return { code: html, language: 'html' };
}
