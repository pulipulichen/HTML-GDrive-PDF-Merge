/* jshint esversion: 11 */
const DEFAULT_PARALLEL_DOWNLOADS = 3;

const decodeBase64Pdf = (base64Data) => {
    const binaryString = window.atob(base64Data);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);

    for (let i = 0; i < len; i += 1) {
        bytes[i] = binaryString.charCodeAt(i);
    }

    return bytes.buffer;
};

export const createUrlMode = ({
    urlsInput,
    directLinksList,
    proxyUrlInput,
    parallelDownloadsInput,
    btnProcessUrl,
    logSection,
    logContainer,
    addLog,
    showLogSection,
    toggleProcessingState,
    mergePdfBuffers,
    t,
    onLanguageChanged
}) => {
    const getUrlList = () => urlsInput.value
        .split('\n')
        .filter((url) => url.trim() !== '');

    const convertToPdfUrl = (url) => {
        const prefix = 'https://docs.google.com/presentation/d/';
        const cleanUrl = url.trim();

        if (!cleanUrl.startsWith(prefix)) {
            return cleanUrl;
        }

        const fileId = cleanUrl.substring(prefix.length).split('/')[0];
        return `${prefix}${fileId}/export/pdf`;
    };

    const getParallelDownloads = () => {
        const value = parseInt(parallelDownloadsInput.value, 10);
        if (Number.isNaN(value) || value < 1) {
            parallelDownloadsInput.value = DEFAULT_PARALLEL_DOWNLOADS;
            return {
                value: DEFAULT_PARALLEL_DOWNLOADS,
                usedDefault: true
            };
        }
        return {
            value,
            usedDefault: false
        };
    };

    const updateDirectLinks = () => {
        const urls = getUrlList();
        directLinksList.innerHTML = '';

        urls.forEach((url, index) => {
            const pdfUrl = convertToPdfUrl(url);
            const li = document.createElement('li');
            li.innerHTML = `
                <a href="${pdfUrl}" target="_blank" rel="noopener noreferrer" class="text-blue-500 hover:underline flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    ${t('url.downloadPdfLink', { index: index + 1 })}
                </a>
            `;
            directLinksList.appendChild(li);
        });
    };

    urlsInput.addEventListener('input', (event) => {
        localStorage.setItem('pdfMerger_urls', event.target.value);
        updateDirectLinks();
    });

    btnProcessUrl.addEventListener('click', async () => {
        const urls = getUrlList();
        const proxyBaseUrl = proxyUrlInput.value.trim();
        const {
            value: parallelDownloads,
            usedDefault
        } = getParallelDownloads();

        showLogSection({
            logSection,
            logContainer
        });

        if (urls.length === 0) {
            addLog(t('errors.noUrls'), 'error');
            return;
        }

        if (!proxyBaseUrl) {
            addLog(t('errors.noProxy'), 'error');
            return;
        }

        toggleProcessingState({
            processing: true,
            mode: 'url'
        });

        if (usedDefault) {
            addLog(t('errors.invalidParallelDownloads', {
                defaultValue: DEFAULT_PARALLEL_DOWNLOADS
            }), 'error');
        }
        addLog(t('log.parallelDownloadSetting', {
            count: parallelDownloads
        }), 'info');

        const pdfBuffers = new Array(urls.length);

        try {
            const downloadOne = async (index) => {
                const pdfUrl = convertToPdfUrl(urls[index]);
                addLog(t('log.preparingDownload', {
                    current: index + 1,
                    total: urls.length,
                    pdfUrl
                }), 'info');

                const fetchUrl = new URL(proxyBaseUrl);
                fetchUrl.searchParams.set('url', pdfUrl);
                const response = await fetch(fetchUrl.toString());

                if (!response.ok) {
                    throw new Error(t('errors.serverResponse', {
                        status: response.status
                    }));
                }

                const responseJson = await response.json();
                if (!responseJson.success) {
                    throw new Error(t('errors.gasFailureStatus'));
                }

                let base64Data = responseJson.base64;
                if (base64Data.includes(',')) {
                    base64Data = base64Data.split(',')[1];
                }

                let buffer;
                try {
                    buffer = decodeBase64Pdf(base64Data);
                } catch (_error) {
                    throw new Error(t('errors.base64Parse'));
                }

                pdfBuffers[index] = buffer;
                addLog(t('log.downloadSuccess', {
                    index: index + 1,
                    sizeMb: (buffer.byteLength / 1024 / 1024).toFixed(2)
                }), 'success');
            };

            let nextIndex = 0;
            const workerCount = Math.min(parallelDownloads, urls.length);
            const workers = Array.from({
                length: workerCount
            }, async () => {
                while (nextIndex < urls.length) {
                    const currentIndex = nextIndex;
                    nextIndex += 1;
                    await downloadOne(currentIndex);
                }
            });
            await Promise.all(workers);

            await mergePdfBuffers(pdfBuffers);
        } catch (error) {
            addLog(`❌ ${t('errors.autoDownloadFailed', { message: error.message })}`, 'error');
            addLog(`💡 ${t('errors.autoDownloadHint')}`, 'error');
        } finally {
            toggleProcessingState({
                processing: false,
                mode: 'url'
            });
        }
    });

    updateDirectLinks();
    onLanguageChanged(() => updateDirectLinks());

    return {
        getUrlList,
        convertToPdfUrl,
        updateDirectLinks
    };
};
