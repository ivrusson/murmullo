import assert from 'node:assert/strict';
import test from 'node:test';
import { formatDuration } from './formatDuration.ts';

test('durations under one hour render as m:ss', () => {
  assert.equal(formatDuration(0), '0:00');
  assert.equal(formatDuration(65_000), '1:05');
  assert.equal(formatDuration(3_599_000), '59:59');
});

test('durations of one hour or more render as h:mm:ss', () => {
  assert.equal(formatDuration(3_600_000), '1:00:00');
  assert.equal(formatDuration(4_503_000), '1:15:03');
  assert.equal(formatDuration(36_000_000), '10:00:00');
});

test('negative or NaN input renders 0:00', () => {
  assert.equal(formatDuration(-5_000), '0:00');
  assert.equal(formatDuration(Number.NaN), '0:00');
});
