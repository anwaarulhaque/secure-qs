const { parse, stringify } = require('../src/index');

describe('querystring parse', () => {
    it('should parse a simple query string', () => {
        const result = parse('foo=bar&baz=qux');
        expect(result).toEqual({ foo: 'bar', baz: 'qux' });
    });

    it('should parse numbers and booleans if options are set', () => {
        const result = parse('num=123&bool=true', { parseNumbers: true, parseBooleans: true });
        expect(result).toEqual({ num: 123, bool: true });
    });

    it('should prevent prototype pollution', () => {
        const result = parse('__proto__=evil');
        expect(result.__proto__).not.toBe('evil');
    });
});

describe('querystring stringify', () => {
    it('should stringify a simple object', () => {
        const result = stringify({ foo: 'bar', baz: 'qux' });
        expect(result).toBe('foo=bar&baz=qux');
    });
});
