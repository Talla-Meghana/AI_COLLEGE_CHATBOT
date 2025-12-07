let translations = {};

fetch('data/languages.json')
  .then(res => res.json())
  .then(data => translations = data);

function changeLanguage(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = translations[lang][key] || el.textContent;
  });
}
