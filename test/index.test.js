'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { copyKeys } = require('..');

test('copies top-level keys and returns the target', () => {
  const target = { a: 1 };
  assert.equal(copyKeys(target, { b: 2 }), target);
  assert.deepEqual(target, { a: 1, b: 2 });
});

test('merges nested objects without losing existing keys', () => {
  assert.deepEqual(
    copyKeys({ db: { host: 'localhost', port: 1 } }, { db: { port: 2 } }),
    { db: { host: 'localhost', port: 2 } }
  );
});

test('replaces arrays instead of merging them', () => {
  assert.deepEqual(copyKeys({ list: [1, 2] }, { list: [3] }), { list: [3] });
});
