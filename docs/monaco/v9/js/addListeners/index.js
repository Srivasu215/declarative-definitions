import bindings from "./bindings.json" with { type: "json" };
import actions from "./actions.js";

window.ks.domPrimitive.bindings.bindEvents("headerId", bindings, actions);