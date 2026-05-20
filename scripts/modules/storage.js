/* jshint esversion: 11 */
export const restorePersistedInputs = ({
    outFilename,
    proxyUrlInput,
    parallelDownloadsInput,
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

    const savedParallelDownloads = parseInt(localStorage.getItem('pdfMerger_parallelDownloads'), 10);
    if (!Number.isNaN(savedParallelDownloads) && savedParallelDownloads >= 1) {
        parallelDownloadsInput.value = savedParallelDownloads;
    }

    const savedUrls = localStorage.getItem('pdfMerger_urls');
    if (savedUrls) {
        urlsInput.value = savedUrls;
        return {
            hasSavedUrls: true
        };
    }

    return {
        hasSavedUrls: false
    };
};

export const loadDefaultUrlsFromFile = async ({
    urlsInput,
    filePath = './url_list.txt'
}) => {
    if (urlsInput.value.trim() !== '') {
        return false;
    }

    try {
        const response = await fetch(filePath, {
            cache: 'no-store'
        });

        if (!response.ok) {
            return false;
        }

        const text = await response.text();
        const urls = text
            .split('\n')
            .map((line) => line.trim())
            .filter((line) => line !== '' && !line.startsWith('#'));

        if (urls.length === 0) {
            return false;
        }

        urlsInput.value = urls.join('\n');
        return true;
    } catch (_error) {
        return false;
    }
};

export const bindPersistedInputs = ({
    outFilename,
    proxyUrlInput,
    parallelDownloadsInput
}) => {
    outFilename.addEventListener('input', (event) => {
        localStorage.setItem('pdfMerger_filename', event.target.value);
    });

    proxyUrlInput.addEventListener('input', (event) => {
        localStorage.setItem('pdfMerger_proxy', event.target.value);
    });

    parallelDownloadsInput.addEventListener('input', (event) => {
        localStorage.setItem('pdfMerger_parallelDownloads', event.target.value);
    });
};
