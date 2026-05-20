/* jshint esversion: 11 */
export const enTranslations = {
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
        parallelDownloads: 'Parallel downloads',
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
        parallelDownloadSetting: 'Parallel download count: {count}',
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
        invalidParallelDownloads: 'Invalid parallel download count. Using default value {defaultValue}.',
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
};
