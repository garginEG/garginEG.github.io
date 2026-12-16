// Импорт словарей и метаданных из соседнего модуля.
// Работает благодаря <script type="module" src="script.js"> в index.html.
import { translations, META } from './translations.js';

// ==== Состояние ====
let currentLang = localStorage.getItem('lang') || 'ru';

// ==== Применение языка ====
function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  // Тексты
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const text = translations[lang]?.[key];
    if (text !== undefined) el.textContent = text;
  });

  // Placeholder-ы (на будущее, если появятся формы)
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    const text = translations[lang]?.[key];
    if (text !== undefined) el.placeholder = text;
  });

  // <title> и кнопка
  document.title = META[lang].title;
  const toggle = document.getElementById('langToggle');
  if (toggle) toggle.textContent = META[lang].toggle;

  localStorage.setItem('lang', lang);
}

// ==== Инициализация ====
function init() {
  // Год в футере
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Переключатель
  const toggle = document.getElementById('langToggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      setLang(currentLang === 'ru' ? 'en' : 'ru');
    });
  }

  // Первичная установка
  setLang(currentLang);
}

// Запуск после загрузки DOM (скрипт модульный = defer по умолчанию)
init();