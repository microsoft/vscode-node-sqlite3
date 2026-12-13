const assert = require('assert');
const { execFileSync } = require('child_process');
const { describe, it } = require('mocha');
const path = require('path');

(process.platform === 'linux' ? describe : describe.skip)('bundled SQLite symbols', function() {
    it('does not export SQLite APIs from the native addon', function() {
        const addon = path.join(__dirname, '..', 'build', 'Release', 'vscode-sqlite3.node');
        const symbols = execFileSync('readelf', ['--wide', '--dyn-syms', addon], { encoding: 'utf8' });
        const exported = symbols.split('\n').filter(line => /\b(?:GLOBAL|WEAK)\s+DEFAULT\s+\d+\s+sqlite3_\S+/.test(line));
        assert.strictEqual(exported.length, 0, `Bundled SQLite symbols are exported:\n${exported.slice(0, 5).join('\n')}`);
    });
});
