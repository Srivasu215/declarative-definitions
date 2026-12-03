import leftEditor from './left/index.js';
import rightEditor from './right/index.js';
import resultEditor from './result/index.js';

const startFunc = async () => {
    try {
        leftEditor().then();
        rightEditor().then();
        resultEditor().then();
    } catch (error) {
        status.textContent = `Unable to initialize Monaco: ${error.message}`;
        console.error(error);
    }
};

export default startFunc;