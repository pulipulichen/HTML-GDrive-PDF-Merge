/* jshint esversion: 11 */
export const createLogger = ({
    logContainer,
    btnClearLogs
}) => {
    const addLog = (msg, type = 'info') => {
        if (logContainer.querySelector('.italic')) {
            logContainer.innerHTML = '';
        }

        const time = new Date().toLocaleTimeString();
        const div = document.createElement('div');

        let colorClass = 'text-gray-300';
        if (type === 'error') colorClass = 'text-red-400';
        if (type === 'success') colorClass = 'text-green-400';

        div.className = colorClass;
        div.innerHTML = `<span class="text-gray-500 mr-2">[${time}]</span>${msg}`;

        logContainer.appendChild(div);
        logContainer.scrollTop = logContainer.scrollHeight;
        btnClearLogs.classList.remove('hidden-panel');
    };

    const clearLogs = () => {
        logContainer.innerHTML = '<div class="text-gray-500 italic text-center mt-8">等待執行...</div>';
        btnClearLogs.classList.add('hidden-panel');
    };

    btnClearLogs.addEventListener('click', clearLogs);

    return {
        addLog,
        clearLogs
    };
};
