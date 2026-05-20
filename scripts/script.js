/* jshint esversion: 11 */
import {
    getDomElements
} from './modules/dom.js';
import {
    restorePersistedInputs,
    bindPersistedInputs,
    loadDefaultUrlsFromFile
} from './modules/storage.js';
import {
    createLogger
} from './modules/logger.js';
import {
    setupTabSwitching,
    toggleProcessingState as toggleProcessingStateUi,
    showLogSection
} from './modules/ui.js';
import {
    createPdfMerger
} from './modules/pdf-merge.js';
import {
    createUrlMode
} from './modules/url-mode.js';
import {
    createLocalMode
} from './modules/local-mode.js';
import {
    createI18n
} from './modules/i18n.js';

document.addEventListener('DOMContentLoaded', async () => {
    const {
        PDFDocument
    } = PDFLib;
    const dom = getDomElements();
    const i18n = createI18n({
        languageSelect: dom.languageSelect
    });

    const appState = {
        currentMode: 'url',
        isProcessing: false
    };

    const {
        hasSavedUrls
    } = restorePersistedInputs({
        outFilename: dom.outFilename,
        proxyUrlInput: dom.proxyUrlInput,
        parallelDownloadsInput: dom.parallelDownloadsInput,
        urlsInput: dom.urlsInput
    });

    if (!hasSavedUrls) {
        await loadDefaultUrlsFromFile({
            urlsInput: dom.urlsInput
        });
    }
    bindPersistedInputs({
        outFilename: dom.outFilename,
        proxyUrlInput: dom.proxyUrlInput,
        parallelDownloadsInput: dom.parallelDownloadsInput
    });

    const {
        addLog
    } = createLogger({
        logContainer: dom.logContainer,
        btnClearLogs: dom.btnClearLogs,
        t: i18n.t,
        onLanguageChanged: i18n.onLanguageChanged
    });

    setupTabSwitching({
        tabUrl: dom.tabUrl,
        tabLocal: dom.tabLocal,
        panelUrlInput: dom.panelUrlInput,
        panelLocalInput: dom.panelLocalInput,
        getIsProcessing: () => appState.isProcessing,
        setCurrentMode: (mode) => {
            appState.currentMode = mode;
        }
    });

    const toggleProcessingState = ({
        processing,
        mode
    }) => {
        toggleProcessingStateUi({
            processing,
            mode,
            setIsProcessing: (value) => {
                appState.isProcessing = value;
            },
            tabUrl: dom.tabUrl,
            tabLocal: dom.tabLocal,
            btnProcessUrl: dom.btnProcessUrl,
            btnTextUrl: dom.btnTextUrl,
            loaderUrl: dom.loaderUrl,
            btnProcessLocal: dom.btnProcessLocal,
            btnTextLocal: dom.btnTextLocal,
            loaderLocal: dom.loaderLocal
        });
    };

    const getRules = () => ({
        rFirst: [parseInt(dom.firstStart.value, 10), parseInt(dom.firstEnd.value, 10)],
        rMid: [parseInt(dom.midStart.value, 10), parseInt(dom.midEnd.value, 10)],
        rLast: [parseInt(dom.lastStart.value, 10), parseInt(dom.lastEnd.value, 10)]
    });

    const {
        mergePdfBuffers
    } = createPdfMerger({
        PDFDocument,
        addLog,
        outFilename: dom.outFilename,
        getRules,
        t: i18n.t
    });

    createUrlMode({
        urlsInput: dom.urlsInput,
        directLinksList: dom.directLinksList,
        proxyUrlInput: dom.proxyUrlInput,
        parallelDownloadsInput: dom.parallelDownloadsInput,
        btnProcessUrl: dom.btnProcessUrl,
        logSection: dom.logSection,
        logContainer: dom.logContainer,
        addLog,
        showLogSection,
        toggleProcessingState,
        mergePdfBuffers,
        t: i18n.t,
        onLanguageChanged: i18n.onLanguageChanged
    });

    createLocalMode({
        fileInput: dom.fileInput,
        dropZone: dom.dropZone,
        fileListContainer: dom.fileListContainer,
        fileList: dom.fileList,
        fileCount: dom.fileCount,
        btnProcessLocal: dom.btnProcessLocal,
        logSection: dom.logSection,
        logContainer: dom.logContainer,
        addLog,
        showLogSection,
        toggleProcessingState,
        mergePdfBuffers,
        t: i18n.t
    });
});
