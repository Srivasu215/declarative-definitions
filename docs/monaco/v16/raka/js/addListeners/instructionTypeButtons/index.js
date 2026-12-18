const DECLARATIVE_INSTRUCTIONS_SINGLE_URL = "https://keshavsoft.github.io/declarative-instructions-single/monaco/v5/raka/";

const renderButtons = (instructionTypes) => {
    const containerEl = document.getElementById("instructionTypeButtonsId");
    if (!containerEl) return;

    containerEl.replaceChildren();

    if (!Array.isArray(instructionTypes) || instructionTypes.length === 0) return;

    instructionTypes.forEach((item) => {
        const key = item?.key?.trim();
        const type = item?.type?.trim();
        if (!key || !type) return;

        const button = document.createElement("button");
        button.type = "button";
        button.className = `btn btn-sm instruction-type-btn ${type === "multi" ? "btn-outline-dark is-multi" : "btn-outline-success"}`;
        button.title = `Open declarative-instructions-single with key=${key} & type=${type}`;

        const keySpan = document.createElement("span");
        keySpan.textContent = key;

        const typeSpan = document.createElement("span");
        typeSpan.className = "instruction-type-badge";
        typeSpan.textContent = type;

        button.append(keySpan, typeSpan);

        button.addEventListener("click", () => {
            const params = new URLSearchParams({ key, type });
            const url = `${DECLARATIVE_INSTRUCTIONS_SINGLE_URL}?${params.toString()}`;
            window.open(url, "_blank", "noopener");
        });

        containerEl.appendChild(button);
    });
};

const startFunc = (editorInstances) => {
    const showSubKeysBtn = document.getElementById("showSubKeysButtonId");
    const showDefBtn = document.getElementById("showDefinitionsButtonId");

    if (showSubKeysBtn) {
        showSubKeysBtn.addEventListener("click", () => {
            renderButtons([]);
        });
    }

    if (showDefBtn) {
        showDefBtn.addEventListener("click", () => {
            try {
                const mainKey = document.getElementById("mainKeySelect")?.value?.trim();
                const subKey = document.getElementById("subKeySelect")?.value?.trim();
                if (!mainKey || !subKey) return;

                const definitionsJson = JSON.parse(editorInstances?.definitions?.getValue() || "{}");
                const definition = definitionsJson?.[mainKey]?.[subKey];
                renderButtons(definition?.["instructions-type"]);
            } catch (error) {
                console.error(error);
            }
        });
    }
};

export default startFunc;
