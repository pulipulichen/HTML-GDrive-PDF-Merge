/* jshint esversion: 11 */
export const restorePersistedInputs = ({
    outFilename,
    proxyUrlInput,
    urlsInput
}) => {
    const savedFilename = localStorage.getItem('pdfMerger_filename');
    if (savedFilename) {
        outFilename.value = savedFilename;
    }

    const savedProxy = localStorage.getItem('pdfMerger_proxy');
    if (savedProxy) {
        proxyUrlInput.value = savedProxy;
    }

    const savedUrls = localStorage.getItem('pdfMerger_urls');
    if (savedUrls) {
        urlsInput.value = savedUrls;
    }
};

export const bindPersistedInputs = ({
    outFilename,
    proxyUrlInput
}) => {
    outFilename.addEventListener('input', (event) => {
        localStorage.setItem('pdfMerger_filename', event.target.value);
    });

    proxyUrlInput.addEventListener('input', (event) => {
        localStorage.setItem('pdfMerger_proxy', event.target.value);
    });
};
