const RULES = [
  { divisor: 3, word: 'Fizz' },
  { divisor: 5, word: 'Buzz' },
]

/**
 * Yields the FizzBuzz values from 1 to `limit`, one at a time:
 * memory usage stays constant however large `limit` is.
 *
 * @param {number} limit
 * @returns {Generator<string>}
 */
export function* fizzbuzz(limit) {
  if (!Number.isSafeInteger(limit) || limit < 1) {
    throw new RangeError('N must be a positive integer')
  }

  for (let number = 1; number <= limit; number++) {
    yield toFizzbuzz(number)
  }
}

function toFizzbuzz(number) {
  const words = RULES.filter(({ divisor }) => number % divisor === 0).map(({ word }) => word)
  return words.join('') || String(number)
}
