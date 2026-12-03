import editors from './editors/index.js';
import addListeners from './addListeners/index.js';

let editorInstances = {};

const start = async () => {
    try {
        addListeners();
        editorInstances = await editors();
        console.log("editorInstances : ", editorInstances);

    } catch (error) {
        const statusElement = document.getElementById('status');
        if (statusElement) {
            statusElement.textContent = `Unable to initialize Monaco: ${error.message}`;
        }
        console.error(error);
    };
};

start();