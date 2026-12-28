import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fizzbuzz } from './fizzbuzz.js'

test('displays every value from 1 to N', () => {
  assert.deepEqual(
    [...fizzbuzz(15)],
    ['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz'],
  )
})

test('stops at N included', () => {
  assert.deepEqual([...fizzbuzz(1)], ['1'])
})

test('computes values lazily', () => {
  const values = fizzbuzz(Number.MAX_SAFE_INTEGER)
  assert.equal(values.next().value, '1')
})

for (const limit of [0, -1, 1.5, NaN, Infinity, '15', undefined]) {
  test(`rejects ${typeof limit} ${limit}`, () => {
    assert.throws(() => [...fizzbuzz(limit)], RangeError)
  })
}
