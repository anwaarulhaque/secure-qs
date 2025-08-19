// Example usage of safe-qs plugin
const { parse, stringify } = require('../src/index');

// Parse a query string
const parsed = parse('user=alice&age=30&active=true', { parseNumbers: true, parseBooleans: true });
console.log('Parsed:', parsed); // { user: 'alice', age: 30, active: true }

// Stringify an object
const str = stringify({ user: 'alice', age: 30, active: true });
console.log('Stringified:', str); // 'user=alice&age=30&active=true'
