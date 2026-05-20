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
    getRules,
    t
}) => {
    const mergePdfBuffers = async (pdfDataArray) => {
        addLog(t('log.initMerge'), 'info');
        const mergedPdf = await PDFDocument.create();
        const {
            rFirst,
            rMid,
            rLast
        } = getRules();

        for (let i = 0; i < pdfDataArray.length; i += 1) {
            try {
                addLog(t('log.readingPdfStructure', {
                    index: i + 1
                }), 'info');
                const pdfDoc = await PDFDocument.load(pdfDataArray[i]);
                const totalPages = pdfDoc.getPageCount();

                let currentRule = rMid;
                if (i === 0) currentRule = rFirst;
                else if (i === pdfDataArray.length - 1) currentRule = rLast;
                if (pdfDataArray.length === 1) currentRule = rFirst;

                const pageIndices = getPagesToKeep(totalPages, currentRule);
                const pageRangeText = (pageIndices.length > 0) ?
                    `${pageIndices[0]} ${t('common.rangeSeparator')} ${pageIndices[pageIndices.length - 1]}` :
                    t('common.none');
                addLog(t('log.keepPagesPlan', {
                    index: i + 1,
                    totalPages,
                    pageRangeText
                }), 'info');

                if (pageIndices.length > 0) {
                    const copiedPages = await mergedPdf.copyPages(pdfDoc, pageIndices);
                    copiedPages.forEach((page) => mergedPdf.addPage(page));
                }
            } catch (error) {
                addLog(t('errors.processingPdf', {
                    index: i + 1,
                    message: error.message
                }), 'error');
                throw error;
            }
        }

        addLog(t('log.generatingFinalPdf'), 'info');
        const mergedPdfBytes = await mergedPdf.save();
        addLog(`✅ ${t('log.mergeDoneDownload')}`, 'success');
        downloadBlob(mergedPdfBytes, outFilename.value);
    };

    return {
        mergePdfBuffers
    };
};
