// Site palette for pages using the Tailwind CDN: warm ink neutrals, violet in place of blue,
// and purple in place of the green families. Load after any inline tailwind.config.
(function () {
  if (!window.tailwind) return;
  const scale = list => Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((step, i) => [step, list[i]]));
  const ink = scale(['#f7f3ec', '#eee8dc', '#e2dbcd', '#cbc4c0', '#a39db3', '#7d7794', '#5c5773', '#443f5e', '#2a2547', '#19152f', '#0f0b1f']);
  const violet = scale(['#f5f3ff', '#ede9fe', '#ddd6fe', '#c4b5fd', '#a78bfa', '#8b5cf6', '#7c3aed', '#6d28d9', '#5b21b6', '#4c1d95', '#2e1065']);
  const purple = scale(['#faf5ff', '#f3e8ff', '#e9d5ff', '#d8b4fe', '#c084fc', '#a855f7', '#9333ea', '#7e22ce', '#6b21a8', '#581c87', '#3b0764']);
  const colors = { slate: ink, gray: ink, zinc: ink, neutral: ink, blue: violet, emerald: purple, green: purple, teal: purple, lime: purple };

  const config = window.tailwind.config || {};
  const theme = config.theme || {};
  const extend = theme.extend || {};
  window.tailwind.config = { ...config, theme: { ...theme, extend: { ...extend, colors: { ...(extend.colors || {}), ...colors } } } };
})();
