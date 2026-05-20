/* jshint esversion: 11 */
export const zhTwTranslations = {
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
        parallelDownloads: '平行下載數量',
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
        parallelDownloadSetting: '平行下載數量: {count}',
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
        invalidParallelDownloads: '平行下載數量無效，已改用預設值 {defaultValue}。',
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
};
