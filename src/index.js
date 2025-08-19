"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function parse(query, options = {}) {
    const obj = {};
    const depthLimit = options.depth ?? 5;
    query.replace(/^\?/, '').split('&').forEach((part) => {
        const [key, value] = part.split('=');
        if (!key)
            return;
        // protect against prototype pollution
        if (['__proto__', 'constructor', 'prototype'].includes(key))
            return;
        let val = decodeURIComponent(value || '');
        if (options.parseNumbers && /^\d+$/.test(val))
            val = Number(val);
        if (options.parseBooleans && (val === 'true' || val === 'false')) {
            val = val === 'true';
        }
        obj[key] = val;
    });
    return obj;
}
function stringify(obj) {
    return Object.entries(obj)
        .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(val))}`)
        .join('&');
}
module.exports = {
    parse,
    stringify,
    ParseOptions: undefined // TypeScript types are not exported at runtime
};
//# sourceMappingURL=index.js.map