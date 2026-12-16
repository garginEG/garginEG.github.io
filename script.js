import { translations, META } from './translations.js';

// Безопасное чтение localStorage
function getStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.warn('Storage unavailable:', error);
    return null;
  }
}

// Безопасное сохранение localStorage
function saveStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.warn('Cannot save settings:', error);
  }
}

// Текущий язык
let currentLang = getStorage('lang') || 'ru';

if (!translations[currentLang]) {
  currentLang = 'ru';
}

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const text = translations[lang]?.[el.dataset.i18n];
    if (text !== undefined) el.textContent = text;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const text = translations[lang]?.[el.dataset.i18nPlaceholder];
    if (text !== undefined) el.placeholder = text;
  });

  document.title = META[lang].title;

  const toggle = document.getElementById('langToggle');
  if (toggle) toggle.textContent = META[lang].toggle;

  saveStorage('lang', lang);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);

  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.textContent = theme === 'dark' ? '☀' : '☾';
    const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    btn.setAttribute('aria-label', label);
    btn.title = label;
  }

  saveStorage('theme', theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

function init() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      setLang(currentLang === 'ru' ? 'en' : 'ru');
    });
  }

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // Если тема не сохранена — берём системную
  const storedTheme = getStorage('theme');

const prefersDark = window.matchMedia
  ? window.matchMedia('(prefers-color-scheme: dark)').matches
  : false;

const initialTheme =
  storedTheme === 'dark' || storedTheme === 'light'
    ? storedTheme
    : prefersDark ? 'dark' : 'light';

applyTheme(initialTheme);

  setLang(currentLang);
}

init();