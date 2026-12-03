import leftEditor from './left/index.js';
import rightEditor from './right/index.js';
import resultEditor from './result/index.js';

const startFunc = async () => {
    const [definitions, data, result] = await Promise.all([
        leftEditor(),
        rightEditor(),
        resultEditor()
    ]);

    return { definitions, data, result };
};

export default startFunc;
