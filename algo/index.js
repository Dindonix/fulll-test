import { fizzbuzz } from './fizzbuzz.js'

try {
  for (const value of fizzbuzz(Number(process.argv[2]))) console.log(value)
} catch (error) {
  if (!(error instanceof RangeError)) throw error
  console.error(`${error.message}. Usage: node index.js <N>`)
  process.exitCode = 1
}
