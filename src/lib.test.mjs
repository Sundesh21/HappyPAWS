/* run: node src/lib.test.mjs */
import assert from 'node:assert';
import { money, setCurrency, NPR_RATE } from './lib.js';

assert.equal(NPR_RATE, 154);
assert.equal(money(42), '$42.00');
assert.equal(money(35.7), '$35.70');

setCurrency('NPR');
assert.equal(money(42), '₨' + (42 * 154).toLocaleString('en-IN'));   // 6,468
assert.equal(money(1), '₨154');
assert.ok(!money(19).includes('.'));   // NPR shows no paisa

setCurrency('USD');
assert.equal(money(19), '$19.00');   // switching back restores USD

console.log('ok');
