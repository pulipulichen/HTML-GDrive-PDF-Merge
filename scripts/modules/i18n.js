/* jshint esversion: 11 */
const LANGUAGE_STORAGE_KEY = 'pdfMerger_language';
const DEFAULT_LANGUAGE = 'en';

const SUPPORTED_LANGUAGES = ['en', 'zh-TW'];

const TRANSLATIONS = {
    en: {
        meta: {
            title: 'Google Slides PDF Merger (Vanilla JS)',
            description: 'Export Google Slides and merge them into a single PDF file.'
        },
        language: {
            label: 'Language'
        },
        header: {
            title: 'Google Slides PDF Merger',
            subtitle: 'Vanilla HTML/JS version - Wide layout and intuitive operation.'
        },
        tab: {
            url: 'Auto Merge via URLs (Experimental)',
            local: 'Local File Merge (Recommended)'
        },
        url: {
            listLabel: 'Google Slides URL list (one per line)',
            noticeStrong: 'Note:',
            noticeBody: 'Please ensure the GAS Proxy URL in the settings section below is filled in. Auto download may fail due to permissions. If nothing happens, click the links below to download manually and switch to Local File Merge.',
            manualTitle: 'If auto download fails, click here to download PDF manually:',
            downloadPdfLink: 'Download PDF #{index}'
        },
        local: {
            dropTitle: 'Click or drag PDF files here',
            dropSubtitle: 'Select multiple files in the order you want to merge',
            selectedPrefix: 'Selected files (',
            selectedSuffix: '):'
        },
        buttons: {
            processUrl: 'Auto Download and Merge',
            processLocal: 'Start Local Merge',
            clear: 'Clear'
        },
        settings: {
            title: 'Merge and Output Settings',
            outFilename: 'Output filename',
            proxyUrl: 'GAS Proxy URL (URL merge mode only)',
            proxyHelp: 'Guide',
            cropRules: 'PDF page trim rules',
            firstPdf: 'First PDF',
            middlePdf: 'Middle PDFs',
            lastPdf: 'Last PDF',
            startPageZero: 'Start page (0-based)',
            startPage: 'Start page',
            endOffset: 'End offset (e.g. -2)',
            endOffsetShort: 'End offset'
        },
        placeholders: {
            urlsInput: 'https://docs.google.com/presentation/d/.../edit',
            proxyUrl: 'https://script.google.com/macros/s/.../exec'
        },
        log: {
            title: 'Execution Log',
            waiting: 'Waiting to run...',
            preparingDownload: 'Preparing download ({current}/{total}): {pdfUrl}',
            downloadSuccess: 'Downloaded file #{index} successfully ({sizeMb} MB)',
            loadingFile: 'Loading file ({current}/{total}): {fileName}',
            initMerge: 'Initializing merge process...',
            readingPdfStructure: 'Reading structure of PDF #{index}...',
            keepPagesPlan: 'PDF #{index} has {totalPages} pages, planned keep range: {pageRangeText}',
            generatingFinalPdf: 'Generating final PDF file...',
            mergeDoneDownload: 'Merge completed! Starting download...'
        },
        errors: {
            noUrls: 'Please enter at least one URL.',
            noProxy: 'Please enter the GAS Proxy URL in the settings section below.',
            serverResponse: 'Server responded with {status}. GAS execution may have failed or timed out.',
            gasFailureStatus: 'GAS proxy server returned failure status (success: false).',
            base64Parse: 'Failed to parse Base64. Please verify GAS returns a pure Base64 string.',
            autoDownloadFailed: 'Auto download failed: {message}',
            autoDownloadHint: 'Tip: This can happen due to browser security constraints. Please use the links above to download manually, then switch to Local File Merge.',
            fileReadFailed: 'Failed to read file.',
            localProcessFailed: 'An error occurred while processing local files: {message}',
            processingPdf: 'Error occurred while processing PDF #{index}: {message}'
        },
        common: {
            none: 'None',
            rangeSeparator: 'to'
        }
    },
    'zh-TW': {
        meta: {
            title: 'Google Slides PDF 合併器 (原生JS版)',
            description: '將 Google Drive 的投影片匯出並合併為單個 PDF 文件。'
        },
        language: {
            label: '語言'
        },
        header: {
            title: 'Google Slides PDF 合併器',
            subtitle: '純原生 HTML/JS 版本 - 超寬版・直覺操作'
        },
        tab: {
            url: '網址自動合併 (實驗性)',
            local: '本地檔案合併 (推薦)'
        },
        url: {
            listLabel: 'Google Slides 網址清單 (一行一個)',
            noticeStrong: '注意：',
            noticeBody: '請確保下方設定區的 GAS Proxy 網址已填寫。自動下載可能因權限失敗，若無反應，請點擊下方連結手動下載後切換到「本地檔案合併」。',
            manualTitle: '如果自動下載失敗，點擊這裡手動下載 PDF：',
            downloadPdfLink: '下載第 {index} 份 PDF'
        },
        local: {
            dropTitle: '點擊或拖曳 PDF 檔案至此',
            dropSubtitle: '請依照要合併的順序選取多個檔案',
            selectedPrefix: '已選取檔案 (',
            selectedSuffix: ')：'
        },
        buttons: {
            processUrl: '自動下載並合併',
            processLocal: '開始合併本地檔案',
            clear: '清除'
        },
        settings: {
            title: '合併與輸出設定',
            outFilename: '輸出檔名',
            proxyUrl: 'GAS Proxy 網址 (網址合併模式專用)',
            proxyHelp: '說明',
            cropRules: 'PDF 頁面裁切規則',
            firstPdf: '第一份 PDF',
            middlePdf: '中間 PDF',
            lastPdf: '最後一份 PDF',
            startPageZero: '起始頁 (0-based)',
            startPage: '起始頁',
            endOffset: '結尾偏移 (如 -2)',
            endOffsetShort: '結尾偏移'
        },
        placeholders: {
            urlsInput: 'https://docs.google.com/presentation/d/.../edit',
            proxyUrl: 'https://script.google.com/macros/s/.../exec'
        },
        log: {
            title: '執行日誌',
            waiting: '等待執行...',
            preparingDownload: '準備下載 ({current}/{total}): {pdfUrl}',
            downloadSuccess: '成功下載第 {index} 份檔案 ({sizeMb} MB)',
            loadingFile: '載入檔案 ({current}/{total}): {fileName}',
            initMerge: '初始化合併程序...',
            readingPdfStructure: '正在讀取第 {index} 份 PDF 檔案結構...',
            keepPagesPlan: '第 {index} 份 PDF 共 {totalPages} 頁，計畫保留索引: {pageRangeText}',
            generatingFinalPdf: '正在生成最終 PDF 檔案...',
            mergeDoneDownload: '合併完成！正在觸發下載...'
        },
        errors: {
            noUrls: '請輸入至少一個網址',
            noProxy: '請在下方設定區輸入 GAS Proxy 網址',
            serverResponse: '伺服器回應 {status}。GAS 執行可能發生錯誤或逾時。',
            gasFailureStatus: 'GAS 代理伺服器回傳失敗狀態 (success: false)',
            base64Parse: '解析 Base64 失敗，請確認 GAS 回傳的是否為純 Base64 字串格式。',
            autoDownloadFailed: '自動下載失敗: {message}',
            autoDownloadHint: '建議：因為瀏覽器安全限制，這是預期狀況。請點擊上方連結手動下載後，切換到「本地檔案合併」。',
            fileReadFailed: '檔案讀取失敗',
            localProcessFailed: '處理本地檔案時發生錯誤: {message}',
            processingPdf: '處理第 {index} 份 PDF 時發生錯誤: {message}'
        },
        common: {
            none: '無',
            rangeSeparator: '到'
        }
    }
};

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
