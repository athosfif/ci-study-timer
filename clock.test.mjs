import test from 'node:test'
import assert from 'node:assert/strict'
import {duration, display, remaining} from './site/clock.mjs'
test('start', () => assert.equal(display(duration), '25:00'))
test('fraction', () => assert.equal(display(59001), '01:00'))
test('finish', () => assert.equal(display(remaining(1, 2)), '00:00'))
test('resume uses only the time left when paused', () => {
  const paused = remaining(duration, 60000)
  const resumedAt = 180000
  assert.equal(display(remaining(resumedAt + paused, resumedAt + 1000)), '23:59')
})
