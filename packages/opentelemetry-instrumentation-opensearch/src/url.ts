const SENSITIVE_QUERY_PARAMETERS = new Set([
  'X-Amz-Signature',
  'X-Amz-Credential',
  'X-Amz-Security-Token',
  'AWSAccessKeyId',
  'Signature',
  'sig',
  'X-Goog-Signature',
])

export const buildFullUrl = (
  path: string,
  origin: string
): string | undefined => {
  try {
    const url = new URL(path, origin)
    for (const key of SENSITIVE_QUERY_PARAMETERS) {
      if (url.searchParams.has(key)) url.searchParams.set(key, 'REDACTED')
    }
    return url.href
  } catch {
    return undefined
  }
}
