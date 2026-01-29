const fs = require('fs');
const path = require('path');
const vm = require('vm');

const readFile = (relativePath) => {
  const fullPath = path.join(__dirname, relativePath);
  return fs.readFileSync(fullPath, 'utf8');
};

const runInSandbox = (code, context) => {
  const sandbox = { ...context };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return sandbox;
};

const loadI18n = () => {
  const i18nCode = readFile('js/i18n.js') + '\n;globalThis.__i18n = window.i18n;';
  const sandbox = runInSandbox(i18nCode, { window: {} });
  return sandbox.__i18n || {};
};

const loadData = () => {
  const dataCode = readFile('js/data.js')
    + '\n;globalThis.__data = { gasProperties, criteriaGroups, materials, thicknessOptions, gases };';
  const sandbox = runInSandbox(dataCode, {});
  return sandbox.__data || {};
};

const parseLangTransl = () => {
  const content = readFile('lang_transl.md');
  const lines = content.split(/\r?\n/);
  const langMap = { EN: 'en', LV: 'lv', LT: 'lt', ET: 'et' };
  const result = {};
  let currentLang = null;
  let currentGas = null;

  lines.forEach(line => {
    const langHeader = line.match(/^#\s+Переводы «Основного применения» \((EN|LV|LT|ET)\)/);
    if (langHeader) {
      currentLang = langMap[langHeader[1]];
      currentGas = null;
      return;
    }

    const gasHeader = line.match(/^##\s+(.+)$/);
    if (gasHeader) {
      currentGas = gasHeader[1].trim();
      return;
    }

    const textLine = line.match(/^(EN|LV|LT|ET):\s*(.+)$/);
    if (textLine && currentLang && currentGas) {
      const lang = langMap[textLine[1]];
      const text = textLine[2].trim();
      if (!result[currentGas]) result[currentGas] = {};
      result[currentGas][lang] = text;
    }
  });

  return result;
};

const isNonEmptyString = (value) => typeof value === 'string' && value.trim().length > 0;

const checkI18n = (i18n) => {
  const baseLang = 'ru';
  const base = i18n[baseLang] || {};
  const langs = Object.keys(i18n).filter(lang => lang !== baseLang);
  const missing = [];

  Object.keys(base).forEach(key => {
    const baseValue = base[key];
    if (!isNonEmptyString(baseValue)) return;
    langs.forEach(lang => {
      const value = i18n[lang]?.[key];
      if (!isNonEmptyString(value)) {
        missing.push({ lang, key });
      }
    });
  });

  return { langs, missing };
};

const checkApplications = (gasProperties) => {
  const langs = ['ru', 'en', 'lv', 'lt', 'et'];
  const missing = [];

  Object.entries(gasProperties || {}).forEach(([gasId, gas]) => {
    const application = gas?.application;
    if (!application || typeof application !== 'object') {
      missing.push({ gasId, lang: 'application', key: 'missing_or_invalid' });
      return;
    }
    langs.forEach(lang => {
      const value = application[lang];
      if (!isNonEmptyString(value)) {
        missing.push({ gasId, lang, key: 'application' });
      }
    });
  });

  return { langs, missing };
};

const normalizeText = (value) => (
  typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : ''
);

const checkLangTranslConsistency = (gasProperties, translMap) => {
  const gasNameById = Object.entries(gasProperties || {}).reduce((acc, [gasId, gas]) => {
    const name = gas?.name || gas?.displayName || gasId;
    const key = typeof name === 'object' ? (name.ru || name.en || gasId) : name;
    acc[gasId] = key;
    return acc;
  }, {});

  const issues = [];
  const langs = ['en', 'lv', 'lt', 'et'];

  Object.entries(gasProperties || {}).forEach(([gasId, gas]) => {
    const gasName = gasNameById[gasId];
    const translEntry = translMap[gasName];
    if (!translEntry) {
      issues.push({ gasId, gasName, lang: 'all', issue: 'missing_in_lang_transl' });
      return;
    }
    langs.forEach(lang => {
      const fromFile = normalizeText(translEntry[lang]);
      const fromData = normalizeText(gas?.application?.[lang]);
      if (fromFile && fromData && fromFile !== fromData) {
        issues.push({ gasId, gasName, lang, issue: 'mismatch' });
      }
    });
  });

  return issues;
};

const main = () => {
  const i18n = loadI18n();
  const data = loadData();
  const translMap = parseLangTransl();

  const i18nReport = checkI18n(i18n);
  const appReport = checkApplications(data.gasProperties);
  const translIssues = checkLangTranslConsistency(data.gasProperties, translMap);

  const totalIssues = i18nReport.missing.length + appReport.missing.length + translIssues.length;

  if (i18nReport.missing.length) {
    console.log('Missing i18n translations:');
    i18nReport.missing.forEach(item => {
      console.log(`- ${item.lang}: ${item.key}`);
    });
  } else {
    console.log('i18n translations: OK');
  }

  if (appReport.missing.length) {
    console.log('\nMissing gas application translations:');
    appReport.missing.forEach(item => {
      console.log(`- ${item.gasId}: ${item.key}.${item.lang}`);
    });
  } else {
    console.log('Gas applications: OK');
  }

  if (translIssues.length) {
    console.log('\nlang_transl.md mismatches:');
    translIssues.forEach(item => {
      console.log(`- ${item.gasId} (${item.gasName}): ${item.lang} ${item.issue}`);
    });
  } else {
    console.log('lang_transl.md consistency: OK');
  }

  if (totalIssues > 0) {
    console.log(`\nFound ${totalIssues} missing translations.`);
    process.exitCode = 1;
  } else {
    console.log('\nAll translations are present.');
  }
};

main();
