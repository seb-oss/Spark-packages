import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { afterEach, beforeEach, test } from 'node:test'

const script = resolve(import.meta.dirname, 'ensure-docker-mirror.mjs')

let bin

beforeEach(() => {
  bin = mkdtempSync(join(tmpdir(), 'docker-mirror-'))
})

afterEach(() => rmSync(bin, { recursive: true, force: true }))

const withDocker = ({ stdout = '', stderr = '', status = 0 }) => {
  writeFileSync(
    join(bin, 'docker'),
    `#!/bin/sh\n${
      stdout ? `echo '${stdout}'\n` : ''
    }${stderr ? `echo '${stderr}' 1>&2\n` : ''}exit ${status}\n`
  )
  chmodSync(join(bin, 'docker'), 0o755)
}

const run = () =>
  spawnSync('node', [script], {
    env: { ...process.env, PATH: `${bin}:${process.env.PATH}` },
    encoding: 'utf8',
  })

test('passes when Docker daemon mirror includes mirror.gcr.io', () => {
  withDocker({ stdout: '["https://mirror.gcr.io"]' })

  const result = run()

  assert.equal(result.status, 0)
})

test('fails when Docker daemon mirror does not include mirror.gcr.io', () => {
  withDocker({ stdout: '[]' })

  const result = run()

  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /mirror\.gcr\.io/)
})

test('fails when docker info is unavailable', () => {
  withDocker({ stderr: 'cannot connect to docker daemon', status: 1 })

  const result = run()

  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /docker info/)
})
