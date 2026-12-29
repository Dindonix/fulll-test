import { fizzbuzz } from './fizzbuzz.js'

const limit = Number(process.argv[2])

if (Number.isSafeInteger(limit) && limit > 0) {
  for (let number = 1; number <= limit; number++) console.log(fizzbuzz(number))
} else {
  console.error('N must be a positive integer. Usage: node index.js <N>')
  process.exitCode = 1
}
