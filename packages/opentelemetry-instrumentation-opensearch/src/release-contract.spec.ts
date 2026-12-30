import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import pkg from '../package.json' with { type: 'json' }

const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8')
const pullRequestWorkflow = readFileSync(
  new URL('../../../.github/workflows/pr_check.yml', import.meta.url),
  'utf8'
)

describe('1.0 package compatibility contract', () => {
  it('bounds the supported OpenSearch client majors', () => {
    expect(pkg.peerDependencies['@opensearch-project/opensearch']).toBe(
      '>=2 <4'
    )
  })

  it('declares a supported Node.js range', () => {
    expect((pkg as any).engines?.node).toMatch(/\S/)
  })

  it('provides a client/server compatibility test command', () => {
    expect((pkg.scripts as any)['test:compatibility']).toMatch(/\S/)
  })

  it('runs the compatibility suite in pull-request CI', () => {
    expect(pullRequestWorkflow).toContain('test:compatibility')
  })
})

describe('1.0 public contract documentation', () => {
  it('documents the supported versions', () => {
    expect(readme).toContain('## Supported versions')
  })

  it('documents whether CommonJS is supported or the package is ESM-only', () => {
    expect(readme).toMatch(/ESM-only|ESM only|CommonJS/)
  })

  it('documents that query bodies are omitted by default', () => {
    expect(readme).toMatch(/By default[^\n]*(?:not captured|omitted)/i)
  })

  it('documents the stability policy for telemetry and configuration', () => {
    expect(readme).toContain('## Stability')
  })

  it('provides a 1.0 migration guide', () => {
    expect(readme).toContain('## Migrating to 1.0')
  })
})
