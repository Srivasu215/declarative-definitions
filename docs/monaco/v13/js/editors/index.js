import leftEditor from './left/index.js';

const startFunc = async () => {
    const [definitions] = await Promise.all([
        leftEditor()
    ]);

    return { definitions };
};

export default startFunc;
