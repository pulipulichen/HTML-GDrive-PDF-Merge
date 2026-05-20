/* jshint esversion: 11 */
export const setupTabSwitching = ({
    tabUrl,
    tabLocal,
    panelUrlInput,
    panelLocalInput,
    getIsProcessing,
    setCurrentMode
}) => {
    tabUrl.addEventListener('click', () => {
        if (getIsProcessing()) return;

        setCurrentMode('url');
        tabUrl.className = 'flex-1 py-2 text-sm font-medium rounded-lg transition-colors bg-white text-blue-600 shadow';
        tabLocal.className = 'flex-1 py-2 text-sm font-medium rounded-lg transition-colors text-gray-500 hover:text-gray-700';
        panelUrlInput.classList.remove('hidden-panel');
        panelLocalInput.classList.add('hidden-panel');
    });

    tabLocal.addEventListener('click', () => {
        if (getIsProcessing()) return;

        setCurrentMode('local');
        tabLocal.className = 'flex-1 py-2 text-sm font-medium rounded-lg transition-colors bg-white text-blue-600 shadow';
        tabUrl.className = 'flex-1 py-2 text-sm font-medium rounded-lg transition-colors text-gray-500 hover:text-gray-700';
        panelLocalInput.classList.remove('hidden-panel');
        panelUrlInput.classList.add('hidden-panel');
    });
};

export const toggleProcessingState = ({
    processing,
    mode,
    setIsProcessing,
    tabUrl,
    tabLocal,
    btnProcessUrl,
    btnTextUrl,
    loaderUrl,
    btnProcessLocal,
    btnTextLocal,
    loaderLocal
}) => {
    setIsProcessing(processing);

    const targetBtn = mode === 'url' ? btnProcessUrl : btnProcessLocal;
    const targetText = mode === 'url' ? btnTextUrl : btnTextLocal;
    const targetLoader = mode === 'url' ? loaderUrl : loaderLocal;

    if (processing) {
        targetBtn.classList.add('opacity-70', 'cursor-not-allowed');
        targetBtn.disabled = true;
        targetText.classList.add('hidden-panel');
        targetLoader.classList.remove('hidden-panel');
        tabUrl.classList.add('pointer-events-none', 'opacity-50');
        tabLocal.classList.add('pointer-events-none', 'opacity-50');
        return;
    }

    targetBtn.classList.remove('opacity-70', 'cursor-not-allowed');
    targetBtn.disabled = false;
    targetText.classList.remove('hidden-panel');
    targetLoader.classList.add('hidden-panel');
    tabUrl.classList.remove('pointer-events-none', 'opacity-50');
    tabLocal.classList.remove('pointer-events-none', 'opacity-50');
};

export const showLogSection = ({
    logSection,
    logContainer
}) => {
    logSection.classList.remove('hidden-panel');
    setTimeout(() => {
        logSection.scrollIntoView({
            behavior: 'smooth',
            block: 'end'
        });
    }, 100);
    logContainer.innerHTML = '';
};
