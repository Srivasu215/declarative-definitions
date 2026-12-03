import MonacoEditor from '../../../monaco/MonacoEditor.js';
import definitions from 'https://keshavsoft.github.io/declarative-definitions/json/v7/definitions.json' with {type: 'json'};

const columnsEditor = new MonacoEditor({
    elementId: 'columnsEditor',
    language: 'json',
    value: JSON.stringify(definitions, null, 4)
});

const startFunc = async () => {
    try {
        await Promise.all([
            columnsEditor.initialize()
        ]);
    } catch (error) {
        status.textContent = `Unable to initialize Monaco: ${error.message}`;
        console.error(error);
    };
};

export default startFunc;