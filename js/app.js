/**
 * Главный файл приложения
 * Точка входа, инициализация калькулятора и UI
 */

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
  const safeGetItem = (key) => {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.warn('Не удалось прочитать localStorage', error);
      return null;
    }
  };
  const safeSetItem = (key, value) => {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.warn('Не удалось записать localStorage', error);
      return false;
    }
  };
  const supportedLangs = ['ru', 'en', 'lv', 'lt', 'et'];
  const normalizeLang = (value) => {
    if (!value || typeof value !== 'string') return null;
    const lower = value.toLowerCase();
    const exact = supportedLangs.find(lang => lang === lower);
    if (exact) return exact;
    const prefix = supportedLangs.find(lang => lower.startsWith(`${lang}-`));
    return prefix || null;
  };
  const storedLang = safeGetItem('shield_calc_lang');
  let resolvedLang = normalizeLang(storedLang)
    || normalizeLang(window.navigator?.language)
    || 'en';

  const applyLangToDocument = (lang) => {
    document.body.dataset.lang = lang;
    document.documentElement.lang = lang;
    safeSetItem('shield_calc_lang', lang);
  };

  applyLangToDocument(resolvedLang);

  const renderLanguageButtons = () => {
    const languageSwitcher = document.getElementById('language-switcher');
    if (!languageSwitcher) return;
    languageSwitcher.innerHTML = supportedLangs
      .map(lang => (
        `<button class="btn btn-outline-secondary btn-sm lang-switch" data-lang="${lang}" type="button">${lang.toUpperCase()}</button>`
      ))
      .join('');
  };

  const updateStaticText = () => {
    const t = window.t;
    if (!t) return;
    const titleEl = document.getElementById('app-title');
    const subtitleEl = document.getElementById('app-subtitle');
    const footerEl = document.getElementById('footer-text');
    const step1 = document.getElementById('step-label-1');
    const step2 = document.getElementById('step-label-2');
    const step3 = document.getElementById('step-label-3');
    const step4 = document.getElementById('step-label-4');
    const step5 = document.getElementById('step-label-5');
    if (titleEl) titleEl.textContent = t('title.app');
    if (subtitleEl) subtitleEl.textContent = t('subtitle.app');
    if (footerEl) footerEl.textContent = t('footer.app');
    document.title = t('title.app');
    if (step1) step1.textContent = t('step.material');
    if (step2) step2.textContent = t('step.process');
    if (step3) step3.textContent = t('step.thickness');
    if (step4) step4.textContent = t('step.gas');
    if (step5) step5.textContent = t('step.result');
    const languageSwitcher = document.getElementById('language-switcher');
    if (languageSwitcher) languageSwitcher.setAttribute('aria-label', t('label.language'));
  };

  const markActiveLang = () => {
    document.querySelectorAll('.lang-switch').forEach(button => {
      const lang = button.dataset.lang;
      button.classList.toggle('active', lang === resolvedLang);
    });
  };

  const updateEditorLabels = () => {
    if (!window.t) return;
    const editorTitle = document.getElementById('editor-title');
    if (editorTitle) {
      editorTitle.textContent = window.t('editor.title');
    }
    const visitLabel = document.getElementById('visit-counter-label');
    if (visitLabel) {
      visitLabel.textContent = window.t('label.visits');
    }
  };

  const updateVisitCounter = (increment) => {
    const totalKey = 'shield_calc_visits_total';
    const uniqueKey = 'shield_calc_visits_unique';
    const lastVisitKey = 'shield_calc_last_visit_ts';
    const uniqueWindowHours = 24;
    const uniqueWindowMs = uniqueWindowHours * 60 * 60 * 1000;
    const now = Date.now();
    const currentTotal = Number.parseInt(safeGetItem(totalKey), 10) || 0;
    const currentUnique = Number.parseInt(safeGetItem(uniqueKey), 10) || 0;
    const lastVisitTs = Number.parseInt(safeGetItem(lastVisitKey), 10) || 0;
    const nextTotal = increment ? currentTotal + 1 : currentTotal;
    const isUnique = increment && (now - lastVisitTs >= uniqueWindowMs);
    const nextUnique = isUnique ? currentUnique + 1 : currentUnique;
    if (increment) {
      safeSetItem(totalKey, String(nextTotal));
      if (isUnique) {
        safeSetItem(uniqueKey, String(nextUnique));
      }
      safeSetItem(lastVisitKey, String(now));
    }
    const counterElement = document.getElementById('visit-counter-value');
    if (counterElement) {
      counterElement.textContent = String(nextTotal);
    }
  };

  const applyLanguageSwitch = (nextLang, incrementVisit) => {
    resolvedLang = nextLang;
    applyLangToDocument(resolvedLang);
    updateStaticText();
    markActiveLang();
    updateEditorLabels();
    updateVisitCounter(incrementVisit);
    rerenderCurrentStep();
  };


  const rerenderCurrentStep = () => {
    if (!window.ui) return;
    window.ui.renderEditorPanel();
    switch (window.ui.currentStep) {
      case 1:
        window.ui.renderStep1();
        break;
      case 2:
        window.ui.renderStep2();
        break;
      case 3:
        window.ui.renderStep3();
        break;
      case 4:
        window.ui.renderStep4();
        break;
      case 5:
        window.ui.renderStep5();
        break;
      default:
        window.ui.renderStep1();
        break;
    }
  };

  renderLanguageButtons();
  updateStaticText();
  markActiveLang();

  // Создание экземпляра калькулятора
  const calculator = new Calculator();
  
  // Создание экземпляра UI
  window.ui = new UI(calculator);

  updateEditorLabels();
  rerenderCurrentStep();

  document.querySelectorAll('.lang-switch').forEach(button => {
    button.addEventListener('click', () => {
      const nextLang = normalizeLang(button.dataset.lang);
      if (!nextLang || nextLang === resolvedLang) return;
      applyLanguageSwitch(nextLang, false);
    });
  });
  
  // Visit counter (per-language)
  updateVisitCounter(true);

  console.log('Калькулятор выбора защитного газа инициализирован');
});

