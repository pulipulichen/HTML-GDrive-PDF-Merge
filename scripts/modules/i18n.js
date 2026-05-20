/* jshint esversion: 11 */
import {
    enTranslations
} from './i18n/en.js';
import {
    zhTwTranslations
} from './i18n/zh-TW.js';

const LANGUAGE_STORAGE_KEY = 'pdfMerger_language';
const DEFAULT_LANGUAGE = 'en';
const TRANSLATIONS = {
    en: enTranslations,
    'zh-TW': zhTwTranslations
};

const SUPPORTED_LANGUAGES = Object.keys(TRANSLATIONS);

const resolveValue = (obj, key) => key
    .split('.')
    .reduce((acc, segment) => (acc && acc[segment] !== undefined ? acc[segment] : undefined), obj);

const interpolate = (template, params = {}) => String(template).replace(/\{(\w+)\}/g, (_match, token) => {
    if (params[token] === undefined || params[token] === null) {
        return '';
    }
    return String(params[token]);
});

const normalizeLanguage = (language) => {
    if (!language) {
        return null;
    }

    const normalized = language.toLowerCase();
    if (normalized.startsWith('zh')) {
        return 'zh-TW';
    }

    if (normalized.startsWith('en')) {
        return 'en';
    }

    return null;
};

const detectBrowserLanguage = () => {
    const candidates = (Array.isArray(navigator.languages) && navigator.languages.length > 0) ?
        navigator.languages :
        [navigator.language];

    for (let i = 0; i < candidates.length; i += 1) {
        const normalized = normalizeLanguage(candidates[i]);
        if (SUPPORTED_LANGUAGES.includes(normalized)) {
            return normalized;
        }
    }

    return DEFAULT_LANGUAGE;
};

export const createI18n = ({
    languageSelect
}) => {
    const listeners = [];
    let currentLanguage = DEFAULT_LANGUAGE;

    const t = (key, params = {}) => {
        const localized = resolveValue(TRANSLATIONS[currentLanguage], key);
        const fallback = resolveValue(TRANSLATIONS[DEFAULT_LANGUAGE], key);
        const finalText = localized !== undefined ? localized : fallback;

        if (finalText === undefined) {
            return key;
        }

        return interpolate(finalText, params);
    };

    const applyStaticTranslations = () => {
        document.documentElement.lang = currentLanguage;
        document.title = t('meta.title');

        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute('content', t('meta.description'));
        }

        document.querySelectorAll('[data-i18n]').forEach((element) => {
            const key = element.getAttribute('data-i18n');
            if (!key) {
                return;
            }
            element.textContent = t(key);
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (!key) {
                return;
            }
            element.setAttribute('placeholder', t(key));
        });

        if (languageSelect) {
            languageSelect.value = currentLanguage;
        }
    };

    const notifyLanguageChanged = () => {
        listeners.forEach((listener) => {
            listener({
                language: currentLanguage,
                t
            });
        });
    };

    const setLanguage = (language, {
        persist = true
    } = {}) => {
        const normalized = normalizeLanguage(language) || DEFAULT_LANGUAGE;
        currentLanguage = normalized;

        applyStaticTranslations();
        if (persist) {
            localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage);
        }
        notifyLanguageChanged();
    };

    const onLanguageChanged = (listener) => {
        listeners.push(listener);
    };

    const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    const initialLanguage = normalizeLanguage(savedLanguage) || detectBrowserLanguage();
    setLanguage(initialLanguage, {
        persist: !!normalizeLanguage(savedLanguage)
    });

    if (languageSelect) {
        languageSelect.addEventListener('change', (event) => {
            setLanguage(event.target.value, {
                persist: true
            });
        });
    }

    return {
        t,
        setLanguage,
        onLanguageChanged,
        getLanguage: () => currentLanguage
    };
};
