export const RULES = {
    heading: {
        rule: /^(#{1,7})\s*(.+)/,
        type: "block",
    },
    // Inline Rules
    bold: {
        rule: /\*\*([^*]+)\*\*/g,
        template: "<b>$1</b>"
    },
    italic: {
        rule: /\*([^*]+)\*/g,
        template: "<i>$1</i>"
    },
    code: {
        rule: /`([^`]+)`/g,
        template: "<code>$1</code>"
    }
};