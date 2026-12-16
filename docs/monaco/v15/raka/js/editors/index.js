import leftEditor from './left/index.js';
import columnsEditor from './columns/index.js';

const startFunc = async () => {
    const [definitions, selectedJson] = await Promise.all([
        leftEditor(),
        columnsEditor()
    ]);

    return { definitions, selectedJson };
};

export default startFunc;
