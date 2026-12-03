import bindings from "./bindings.json" with { type: "json" };
import actions from "./actions.js";

const startFunc = () => {
    window.ks.domPrimitive.bindings.bindEvents("headerId", bindings, actions);
};

export default startFunc;