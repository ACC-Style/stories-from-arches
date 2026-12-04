/**
 * Inject CMS HTML into a Storybook canvas.
 * Recreates <script> tags so vanilla IIFEs run (innerHTML does not execute them).
 * @param {string} html
 * @returns {HTMLElement}
 */
export function renderSnippet(html) {
  const root = document.createElement('div');
  root.className = 'stories-from-arches-preview wrapper-container reading-typography';
  root.innerHTML = html;

  const scripts = Array.from(root.querySelectorAll('script'));
  for (const oldScript of scripts) {
    const newScript = document.createElement('script');
    for (const attr of oldScript.attributes) {
      newScript.setAttribute(attr.name, attr.value);
    }
    newScript.textContent = oldScript.textContent;
    oldScript.replaceWith(newScript);
  }

  return root;
}
