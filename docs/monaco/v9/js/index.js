import editors from './editors/index.js';
import './addListeners/index.js';

const start = async () => {
    try {
        addListeners();
        editors().then();
    } catch (error) {
        status.textContent = `Unable to initialize Monaco: ${error.message}`;
        console.error(error);
    };
};

start();