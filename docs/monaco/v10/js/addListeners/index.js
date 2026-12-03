import bindings from "./bindings.json" with { type: "json" };
import actions from "./actions.js";

const startFunc = (editorInstances) => {
    const boundActions = actions(editorInstances);
    window.ks.domPrimitive.bindings.bindEvents("headerId", bindings, boundActions);
};

export default startFunc;
