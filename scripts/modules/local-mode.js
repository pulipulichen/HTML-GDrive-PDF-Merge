/* jshint esversion: 11 */
export const createLocalMode = ({
    fileInput,
    dropZone,
    fileListContainer,
    fileList,
    fileCount,
    btnProcessLocal,
    logSection,
    logContainer,
    addLog,
    showLogSection,
    toggleProcessingState,
    mergePdfBuffers,
    t
}) => {
    let localFilesArray = [];
    const readFileAsArrayBuffer = (file) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => resolve(event.target.result);
        reader.onerror = () => reject(new Error(t('errors.fileReadFailed')));
        reader.readAsArrayBuffer(file);
    });

    const updateFileListUI = () => {
        fileList.innerHTML = '';

        if (localFilesArray.length > 0) {
            fileListContainer.classList.remove('hidden-panel');
            fileCount.textContent = localFilesArray.length;

            localFilesArray.forEach((file, index) => {
                const li = document.createElement('li');
                li.className = 'flex items-center gap-2';
                li.innerHTML = `
                    <span class="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold shrink-0">${index + 1}</span>
                    <span class="truncate flex-1">${file.name}</span>
                `;
                fileList.appendChild(li);
            });

            btnProcessLocal.classList.remove('opacity-50', 'cursor-not-allowed');
            btnProcessLocal.disabled = false;
            return;
        }

        fileListContainer.classList.add('hidden-panel');
        btnProcessLocal.classList.add('opacity-50', 'cursor-not-allowed');
        btnProcessLocal.disabled = true;
    };

    fileInput.addEventListener('change', (event) => {
        if (event.target.files.length === 0) return;

        localFilesArray = Array.from(event.target.files);
        localFilesArray.sort((a, b) => a.name.localeCompare(b.name));
        updateFileListUI();
    });

    dropZone.addEventListener('dragover', (event) => {
        event.preventDefault();
        dropZone.classList.add('dragover');
    });

    ['dragleave', 'dragend', 'drop'].forEach((evt) => {
        dropZone.addEventListener(evt, () => dropZone.classList.remove('dragover'));
    });

    btnProcessLocal.addEventListener('click', async () => {
        if (localFilesArray.length === 0) return;

        showLogSection({
            logSection,
            logContainer
        });

        toggleProcessingState({
            processing: true,
            mode: 'local'
        });

        try {
            const pdfBuffers = [];

            for (let i = 0; i < localFilesArray.length; i += 1) {
                const file = localFilesArray[i];
                addLog(t('log.loadingFile', {
                    current: i + 1,
                    total: localFilesArray.length,
                    fileName: file.name
                }), 'info');
                const buffer = await readFileAsArrayBuffer(file);

                pdfBuffers.push(buffer);
            }

            await mergePdfBuffers(pdfBuffers);
        } catch (error) {
            addLog(`❌ ${t('errors.localProcessFailed', { message: error.message })}`, 'error');
        } finally {
            toggleProcessingState({
                processing: false,
                mode: 'local'
            });
        }
    });

    return {
        getLocalFiles: () => localFilesArray
    };
};
