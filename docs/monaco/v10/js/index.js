import editors from './editors/index.js';
import addListeners from './addListeners/index.js';

const showMainKeys = (inDefinitions) => {
    const definitions = JSON.parse(inDefinitions);

    const keys = Object.keys(definitions);
    // window.ks.jsonRenderers.build.fromInstructions.render

    console.log(keys); // ["name", "age", "role"]
    let columns = [{
        options: keys
    }];

    const spec = window.ks.jsonRenderers.build.fromInstructions.render({
        control: "select",
        type: "simple",
        data: { columns },
        targetHtmlId: "mainKeySelectContainerId"
    });
    console.log("spec : ", spec);
};

const start = async () => {
    try {
        const editorInstances = await editors();

        showMainKeys(editorInstances?.definitions?.value);

        addListeners(editorInstances);
    } catch (error) {
        const statusElement = document.getElementById('status');
        if (statusElement) {
            statusElement.textContent = `Unable to initialize Monaco: ${error.message}`;
        }
        console.error(error);
    };
};

start();
