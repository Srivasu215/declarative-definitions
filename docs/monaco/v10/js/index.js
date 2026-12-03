import editors from './editors/index.js';
import addListeners from './addListeners/index.js';

const start = async () => {
    try {
        const editorInstances = await editors();
        addListeners(editorInstances);
    } catch (error) {
        const statusElement = document.getElementById('status');
        if (statusElement) {
            statusElement.textContent = `Unable to initialize Monaco: ${error.message}`;
        }
        console.error(error);
    };
};

start();
