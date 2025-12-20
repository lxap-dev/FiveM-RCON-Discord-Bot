export function createButton(label, customId) {
    return {
        type: 2,
        label: label,
        style: 1,
        custom_id: customId,
    };
}

export function createRow(components) {
    return {
        type: 1,
        components: components,
    };
}

export function createSelectMenu(customId, options) {
    return {
        type: 3,
        custom_id: customId,
        options: options,
    };
}