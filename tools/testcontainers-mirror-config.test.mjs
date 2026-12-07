import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { test } from 'node:test'

const root = resolve(import.meta.dirname, '..')
const packageJson = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))

test('root e2e scripts run daemon mirror check', () => {
  const testScript = packageJson.scripts?.['test:e2e']
  const watchScript = packageJson.scripts?.['test:e2e:watch']

  assert.ok(testScript, 'missing root test:e2e script')
  assert.ok(watchScript, 'missing root test:e2e:watch script')
  assert.match(testScript, /^node tools\/ensure-docker-mirror\.mjs && turbo test:e2e$/)
  assert.match(
    watchScript,
    /^node tools\/ensure-docker-mirror\.mjs && turbo watch test:e2e$/
  )
  assert.doesNotMatch(testScript, /TESTCONTAINERS_HUB_IMAGE_NAME_PREFIX/)
  assert.doesNotMatch(watchScript, /TESTCONTAINERS_HUB_IMAGE_NAME_PREFIX/)
})
