
let editorInstances = {};
let fullDefinitions = {};

export const actions = {
    setEditorInstances: (instances) => {
      // debugger
        editorInstances = instances;

        try {
            fullDefinitions = JSON.parse(instances.columns.getValue());
        } catch (error) {
            console.error("JSON parsing failed:", error);
            return;
        }

        const rootSelect = document.getElementById('rootSelect');
        if (!rootSelect) return console.error("rootSelect not found!");

        rootSelect.innerHTML = '<option value="">Select Control</option>';

        Object.keys(fullDefinitions).forEach(key => {
            rootSelect.add(new Option(key, key));
        });

        console.log("Root options loaded:", rootSelect.options.length - 1);

        rootSelect.onchange = () => {
            const key = rootSelect.value;
            console.log("Selected Root:", key);

            if (key) {
                editorInstances.columns.setValue(
                    JSON.stringify(fullDefinitions[key], null, 4)
                );
            }
        };
    },

    resultButtonClick: () => {
        const resultEditor = editorInstances.result;
        if (!resultEditor) return console.error("Result editor not found!");

        console.log("Result JSON:", resultEditor.getValue());
    }
};

export default actions;
