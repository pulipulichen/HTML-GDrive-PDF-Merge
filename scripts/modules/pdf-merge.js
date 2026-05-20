/* jshint esversion: 11 */
const getPagesToKeep = (totalCount, rule) => {
    let start = rule[0];
    let end = totalCount + rule[1];

    if (start < 0) start = 0;
    if (end > totalCount) end = totalCount;
    if (start > end) return [];

    const indices = [];
    for (let i = start; i < end; i += 1) {
        indices.push(i);
    }
    return indices;
};

const downloadBlob = (bytes, filename) => {
    const blob = new Blob([bytes], {
        type: 'application/pdf'
    });
    const url = window.URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    const finalName = filename.trim() || 'merged_document';

    anchor.href = url;
    anchor.download = finalName.endsWith('.pdf') ? finalName : `${finalName}.pdf`;

    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    window.URL.revokeObjectURL(url);
};

export const createPdfMerger = ({
    PDFDocument,
    addLog,
    outFilename,
    getRules
}) => {
    const mergePdfBuffers = async (pdfDataArray) => {
        addLog('初始化合併程序...', 'info');
        const mergedPdf = await PDFDocument.create();
        const {
            rFirst,
            rMid,
            rLast
        } = getRules();

        for (let i = 0; i < pdfDataArray.length; i += 1) {
            try {
                addLog(`正在讀取第 ${i + 1} 份 PDF 檔案結構...`, 'info');
                const pdfDoc = await PDFDocument.load(pdfDataArray[i]);
                const totalPages = pdfDoc.getPageCount();

                let currentRule = rMid;
                if (i === 0) currentRule = rFirst;
                else if (i === pdfDataArray.length - 1) currentRule = rLast;
                if (pdfDataArray.length === 1) currentRule = rFirst;

                const pageIndices = getPagesToKeep(totalPages, currentRule);
                const pageRangeText = pageIndices.length > 0
                    ? `${pageIndices[0]} 到 ${pageIndices[pageIndices.length - 1]}`
                    : '無';
                addLog(`第 ${i + 1} 份 PDF 共 ${totalPages} 頁，計畫保留索引: ${pageRangeText}`, 'info');

                if (pageIndices.length > 0) {
                    const copiedPages = await mergedPdf.copyPages(pdfDoc, pageIndices);
                    copiedPages.forEach((page) => mergedPdf.addPage(page));
                }
            } catch (error) {
                addLog(`處理第 ${i + 1} 份 PDF 時發生錯誤: ${error.message}`, 'error');
                throw error;
            }
        }

        addLog('正在生成最終 PDF 檔案...', 'info');
        const mergedPdfBytes = await mergedPdf.save();
        addLog('✅ 合併完成！正在觸發下載...', 'success');
        downloadBlob(mergedPdfBytes, outFilename.value);
    };

    return {
        mergePdfBuffers
    };
};
