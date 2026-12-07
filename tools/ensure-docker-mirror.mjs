import { spawnSync } from 'node:child_process'

const mirrorHost = 'mirror.gcr.io'

const result = spawnSync('docker', ['info', '--format', '{{json .RegistryConfig.Mirrors}}'], {
  encoding: 'utf8',
})

if (result.status !== 0) {
  process.stderr.write(
    `Failed to run "docker info" while checking Docker Hub mirror configuration.\n${result.stderr}`
  )
  process.exit(1)
}

let mirrors
try {
  mirrors = JSON.parse(result.stdout.trim())
} catch {
  process.stderr.write(
    `Could not parse Docker mirror configuration from "docker info".\nOutput: ${result.stdout}`
  )
  process.exit(1)
}

if (!Array.isArray(mirrors)) {
  process.stderr.write(
    `Unexpected Docker mirror format from "docker info".\nOutput: ${result.stdout}`
  )
  process.exit(1)
}

const hasMirror = mirrors.some(
  (mirror) => typeof mirror === 'string' && mirror.includes(mirrorHost)
)

if (!hasMirror) {
  process.stderr.write(
    `Docker Hub mirror is not configured.\n` +
      `Configure your Docker daemon with registry-mirrors including "https://${mirrorHost}" and retry.\n`
  )
  process.exit(1)
}
