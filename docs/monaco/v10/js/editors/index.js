import leftEditor from './left/index.js';
import rightEditor from './right/index.js';
import resultEditor from './result/index.js';
import actions from '../addListeners/actions.js';

const editorInstances = {};

const startFunc = async () => {
    const [columns, data, result] = await Promise.all([
        leftEditor(),
        rightEditor(),
        resultEditor()
    ]);

    Object.assign(editorInstances, { columns, data, result });
    actions.setEditorInstances(editorInstances);
    return editorInstances;
};

export default startFunc;
