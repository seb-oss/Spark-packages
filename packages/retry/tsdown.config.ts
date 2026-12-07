import config from '@sebspark/tsconfig/tsdown'
export default {
  ...config,
  checks: {
    ...config.checks,
    legacyCjs: false,
  },
  failOnWarn: false,
}
