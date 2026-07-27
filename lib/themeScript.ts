// Runs before paint (see app/layout.tsx <head>) so the correct theme is
// applied immediately — no flash of the wrong palette on load.
export const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var theme =
      stored === 'light' || stored === 'dark'
        ? stored
        : window.matchMedia('(prefers-color-scheme: light)').matches
        ? 'light'
        : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;
