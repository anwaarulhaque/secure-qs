interface ParseOptions {
    depth?: number;
    parseNumbers?: boolean;
    parseBooleans?: boolean;
}

function parse(query: string, options: ParseOptions = {}) {
    const obj: Record<string, any> = {};
    const depthLimit = options.depth ?? 5;

    query.replace(/^\?/, '').split('&').forEach((part) => {
        const [key, value] = part.split('=');
        if (!key) return;

        // protect against prototype pollution
        if (["__proto__", "constructor", "prototype"].includes(key)) return;

        let val: any = decodeURIComponent(value || '');

        if (options.parseNumbers && /^\d+$/.test(val)) val = Number(val);
        if (options.parseBooleans && (val === 'true' || val === 'false')) {
            val = val === 'true';
        }

        obj[key] = val;
    });

    // Freeze the result to prevent tampering
    return Object.freeze(obj);
}

function stringify(obj: Record<string, any>): string {
    return Object.entries(obj)
        .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(val))}`)
        .join('&');
}

module.exports = {
    parse,
    stringify,
    ParseOptions: undefined // TypeScript types are not exported at runtime
};
