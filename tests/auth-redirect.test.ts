import test from 'node:test';
import assert from 'node:assert/strict';
import { safeAuthRedirect } from '../src/lib/nihongo/auth-redirect';

test('accepts same-origin paths with query parameters', () => {
  assert.equal(safeAuthRedirect('/learn/grammar?level=N4'), '/learn/grammar?level=N4');
  assert.equal(safeAuthRedirect('/admin'), '/admin');
});

test('blocks external and malformed authentication destinations', () => {
  for (const unsafe of [
    '//evil.example', '/\\evil.example', 'https://evil.example',
    'javascript:alert(1)', 'learn', '/\nevil.example',
  ]) {
    assert.equal(safeAuthRedirect(unsafe), '/learn', unsafe);
  }
  assert.equal(safeAuthRedirect(null), '/learn');
});
