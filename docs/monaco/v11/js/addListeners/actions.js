export const createActions = (editorInstances) => ({
  resultButtonClick: () => {
    const resultEditor = editorInstances.result;
    if (!resultEditor) {
      console.warn("Result editor is not available yet.");
      return;
    }
    console.log(resultEditor.getValue());
  }
});

export default createActions;
