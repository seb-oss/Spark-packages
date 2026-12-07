import { defineConfig } from 'tsdown'

const tsgoExperimentalWarning = 'TypeScript Go is experimental. Some options will be unavailable.'
const tsgoDeprecatedWarning =
  'The `tsgo` generator on TypeScript 7.0 is deprecated and will be removed in the next minor. Upgrade to TypeScript 7.1 or later.'

const dtsLogger = {
  info: (...args) => console.info(...args),
  warn: (...args) => {
    if (typeof args[0] === 'string' && args[0].includes(tsgoExperimentalWarning)) return
    if (typeof args[0] === 'string' && args[0].includes(tsgoDeprecatedWarning)) return
    console.warn(...args)
  },
  error: (...args) => console.error(...args),
}

/** @type {import('tsdown').UserConfig} */
const userConfig = {
  format: ['esm'],
  platform: 'node',
  target: 'node24',
  dts: { logger: dtsLogger },
  sourcemap: true,
  clean: true,
  inputOptions: {
    checks: {
      eval: false,
    },
  },
}

export default defineConfig(userConfig)
