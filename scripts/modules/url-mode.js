/* jshint esversion: 11 */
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
    btnProcessUrl,
    logSection,
    logContainer,
    addLog,
    showLogSection,
    toggleProcessingState,
    mergePdfBuffers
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

    const updateDirectLinks = () => {
        const urls = getUrlList();
        directLinksList.innerHTML = '';

        urls.forEach((url, index) => {
            const pdfUrl = convertToPdfUrl(url);
            const li = document.createElement('li');
            li.innerHTML = `
                <a href="${pdfUrl}" target="_blank" rel="noopener noreferrer" class="text-blue-500 hover:underline flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    下載第 ${index + 1} 份 PDF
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

        showLogSection({
            logSection,
            logContainer
        });

        if (urls.length === 0) {
            addLog('請輸入至少一個網址', 'error');
            return;
        }

        if (!proxyBaseUrl) {
            addLog('請在下方設定區輸入 GAS Proxy 網址', 'error');
            return;
        }

        toggleProcessingState({
            processing: true,
            mode: 'url'
        });

        const pdfBuffers = [];

        try {
            for (let i = 0; i < urls.length; i += 1) {
                const pdfUrl = convertToPdfUrl(urls[i]);
                addLog(`準備下載 (${i + 1}/${urls.length}): ${pdfUrl}`, 'info');

                const fetchUrl = new URL(proxyBaseUrl);
                fetchUrl.searchParams.set('url', pdfUrl);
                const response = await fetch(fetchUrl.toString());

                if (!response.ok) {
                    throw new Error(`伺服器回應 ${response.status}。GAS 執行可能發生錯誤或逾時。`);
                }

                const responseJson = await response.json();
                if (!responseJson.success) {
                    throw new Error('GAS 代理伺服器回傳失敗狀態 (success: false)');
                }

                let base64Data = responseJson.base64;
                if (base64Data.includes(',')) {
                    base64Data = base64Data.split(',')[1];
                }

                let buffer;
                try {
                    buffer = decodeBase64Pdf(base64Data);
                } catch (_error) {
                    throw new Error('解析 Base64 失敗，請確認 GAS 回傳的是否為純 Base64 字串格式。');
                }

                pdfBuffers.push(buffer);
                addLog(`成功下載第 ${i + 1} 份檔案 (${(buffer.byteLength / 1024 / 1024).toFixed(2)} MB)`, 'success');
            }

            await mergePdfBuffers(pdfBuffers);
        } catch (error) {
            addLog(`❌ 自動下載失敗: ${error.message}`, 'error');
            addLog('💡 建議：因為瀏覽器安全限制，這是預期狀況。請點擊上方連結手動下載後，切換到「本地檔案合併」。', 'error');
        } finally {
            toggleProcessingState({
                processing: false,
                mode: 'url'
            });
        }
    });

    updateDirectLinks();

    return {
        getUrlList,
        convertToPdfUrl,
        updateDirectLinks
    };
};
