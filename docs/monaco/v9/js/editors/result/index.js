import MonacoEditor from '../../../monaco/MonacoEditor.js';
import definitions from '../../../data/menu.json' with {type: 'json'};

const columnsEditor = new MonacoEditor({
    elementId: 'resultEditor',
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