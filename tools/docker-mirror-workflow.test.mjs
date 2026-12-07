import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { test } from 'node:test'

const root = resolve(import.meta.dirname, '..')

const workflows = ['.github/workflows/pr_check.yml', '.github/workflows/release.yml']

for (const workflow of workflows) {
  test(`${workflow}: e2e job configures Docker Hub mirror`, () => {
    const content = readFileSync(resolve(root, workflow), 'utf8')
    const e2eJob = content.match(/\n  e2e:\n([\s\S]*?)(?:\n  [a-z0-9_-]+:\n|\n$)/)

    assert.ok(e2eJob, 'missing e2e job')
    assert.match(e2eJob[1], /uses:\s*docker\/setup-docker-action@/)
    assert.match(e2eJob[1], /"registry-mirrors": \["https:\/\/mirror\.gcr\.io"\]/)
  })
}
