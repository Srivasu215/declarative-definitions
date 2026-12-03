let editorInstances = {};

export const actions = {
  setEditorInstances: (instances) => {
    editorInstances = instances;
  },
  resultButtonClick: () => {
    const resultEditor = editorInstances.result;
    if (!resultEditor) {
      console.warn("Result editor is not available yet.");
      return;
    }
    console.log(resultEditor.getValue());
  }
};

export default actions;
