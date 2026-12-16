// Всё в одном файле — без import/export.
// Работает через file://, на GitHub Pages, где угодно.

const translations = {
  ru: {
    'nav.about': 'О себе',
    'nav.pet': 'Pet-проекты',
    'nav.commercial': 'Коммерческие',
    'nav.contact': 'Контакты',

    'hero.eyebrow': 'DATA / AI ENGINEER',
    'hero.name': 'Егор Гаргин',
    'hero.lead': 'Строю ETL-пайплайны на Python и SQL, работаю с PostgreSQL. Также делаю быстрые коммерческие решения с AI-ассистентами (вайбкодинг).',
    'hero.contact': 'Связаться',

    'about.title': 'О себе',
    'about.p1': 'Меня зовут Егор. Учусь программированию с фокусом на Data / AI Engineering. Основное направление — Data Engineering: проектирование ETL-пайплайнов, работа с SQL и PostgreSQL, подготовка данных для аналитики и ML.',
    'about.p2': 'Помимо классического Data Engineering, занимаюсь вайбкодингом — создаю коммерческие решения (сайты, лендинги, автоматизации) с помощью AI-ассистентов. Часть кода пишу вручную, часть — с AI, что позволяет быстро закрывать задачи заказчика.',
    'about.stack': 'Стек',

    'pet.title': 'Pet-проекты',
    'pet.sub': 'Проекты для развития навыков — от ETL до проверки качества данных',
    'pet.p1.desc': 'Проект по проверке качества данных: валидация схемы, поиск пропусков, дублей и аномалий.',
    'pet.p2.desc': 'Формирование отчётности из хранилища данных: SQL-запросы, агрегации, подготовка выгрузок.',
    'pet.p3.desc': 'Мини ETL-пайплайн: извлечение данных из источника, трансформация и загрузка в целевую таблицу.',

    'commercial.title': 'Коммерческие работы',
    'commercial.sub': 'Вайбкодинг — быстрые решения с использованием AI-ассистентов',
    'commercial.placeholder': 'Здесь будет описание коммерческого кейса: задача заказчика, что было сделано, результат и сроки.',

    'contact.title': 'Контакты'
  },

  en: {
    'nav.about': 'About',
    'nav.pet': 'Pet Projects',
    'nav.commercial': 'Commercial',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'DATA / AI ENGINEER',
    'hero.name': 'Egor Gargin',
    'hero.lead': 'I build ETL pipelines with Python and SQL, working with PostgreSQL. I also deliver fast commercial solutions with AI assistants (vibe coding).',
    'hero.contact': 'Get in touch',

    'about.title': 'About',
    'about.p1': "My name is Egor. I'm learning programming with a focus on Data / AI Engineering. My main track is Data Engineering: designing ETL pipelines, working with SQL and PostgreSQL, preparing data for analytics and ML.",
    'about.p2': 'Besides classic Data Engineering, I do vibe coding — building commercial solutions (websites, landing pages, automations) with AI assistants. Part of the code is written by hand, part with AI, which lets me deliver client tasks quickly.',
    'about.stack': 'Stack',

    'pet.title': 'Pet Projects',
    'pet.sub': 'Skill-building projects — from ETL to data quality checks',
    'pet.p1.desc': 'Data quality project: schema validation, missing values, duplicates, and anomalies detection.',
    'pet.p2.desc': 'Reporting from a data warehouse: SQL queries, aggregations, data exports.',
    'pet.p3.desc': 'Mini ETL pipeline: extract from a source, transform, and load into a target table.',

    'commercial.title': 'Commercial Work',
    'commercial.sub': 'Vibe coding — fast solutions powered by AI assistants',
    'commercial.placeholder': 'Case study coming soon: client task, what was done, result and timeline.',

    'contact.title': 'Contact'
  }
};

const META = {
  ru: { title: 'Егор Гаргин — Data / AI Engineer', toggle: 'EN' },
  en: { title: 'Egor Gargin — Data / AI Engineer', toggle: 'RU' }
};

let currentLang = localStorage.getItem('lang') || 'ru';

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

  localStorage.setItem('lang', lang);
}

function init() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const toggle = document.getElementById('langToggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      setLang(currentLang === 'ru' ? 'en' : 'ru');
    });
  }

  setLang(currentLang);
}

// Скрипт подключён в конце <body>, DOM уже готов.
init();