import MonacoEditor from '../../../monaco/MonacoEditor.js';
import definitions from '../../../data/menu.json' with {type: 'json'};

const columnsEditor = new MonacoEditor({
    elementId: 'resultEditor',
    language: 'json',
    value: JSON.stringify(definitions, null, 4)
});

const startFunc = async () => {
    return columnsEditor.initialize();
};

export default startFunc;
