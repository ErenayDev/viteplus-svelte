/* Example benchmark file */
import { test } from "vite-plus/test";

test('parsing performance', async ({ bench }) => {
  await bench('parse', () => {
    JSON.parse('{"key":"value"}')
  }).run()
})
