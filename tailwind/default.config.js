// Default Tailwind palette build -> css/tailwind-default.css, for the older pages that never used the site palette.
const pagesLinking = require('./pages');

module.exports = {
  darkMode: 'class',
  content: [...pagesLinking('tailwind-default.css'), '../js/**/*.js'],
};
