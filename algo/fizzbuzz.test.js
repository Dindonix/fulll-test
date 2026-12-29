import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fizzbuzz } from './fizzbuzz.js'

test('returns Fizz for multiples of 3', () => {
  assert.equal(fizzbuzz(3), 'Fizz')
  assert.equal(fizzbuzz(9), 'Fizz')
})

test('returns Buzz for multiples of 5', () => {
  assert.equal(fizzbuzz(5), 'Buzz')
  assert.equal(fizzbuzz(20), 'Buzz')
})

test('returns FizzBuzz for multiples of 3 and 5', () => {
  assert.equal(fizzbuzz(15), 'FizzBuzz')
  assert.equal(fizzbuzz(30), 'FizzBuzz')
})

test('returns the number otherwise', () => {
  assert.equal(fizzbuzz(1), '1')
  assert.equal(fizzbuzz(7), '7')
})
