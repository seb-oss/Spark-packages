const METHOD_OPERATIONS: Record<string, string> = {
  PUT: 'indices.create',
  DELETE: 'indices.delete',
}

const OPERATION_ALIASES: Record<string, string> = {
  doc: 'index',
}

export const parsePath = (
  path: string,
  method?: string
): {
  index?: string
  operation?: string
  parameters?: Record<string, string>
} => {
  let decoded: string
  try {
    decoded = decodeURIComponent(path)
  } catch {
    return {}
  }

  const documentMatch = decoded.match(/^\/([^/]+)\/_doc\/([^/]+)$/)
  if (documentMatch && method?.toUpperCase() === 'GET') {
    return {
      index: documentMatch[1],
      operation: 'get',
      parameters: { id: documentMatch[2] },
    }
  }

  const snapshotMatch = decoded.match(/^\/_snapshot\/([^/]+)\/([^/]+)$/)
  if (snapshotMatch && method?.toUpperCase() === 'PUT') {
    return {
      operation: 'snapshot.create',
      parameters: {
        repository: snapshotMatch[1],
        snapshot: snapshotMatch[2],
      },
    }
  }

  const taskMatch = decoded.match(/^\/_tasks\/([^/]+)$/)
  if (taskMatch) {
    return {
      operation: 'tasks.get',
      parameters: { task_id: taskMatch[1] },
    }
  }

  const namespacedMatch = decoded.match(/^\/_(cat|cluster)\/([^/]+)/)
  if (namespacedMatch) {
    return { operation: `${namespacedMatch[1]}.${namespacedMatch[2]}` }
  }

  const match = decoded.match(/^\/(?:([^/_][^/]*)\/)?_([^/]+)/)
  if (match) {
    const operation = OPERATION_ALIASES[match[2]] ?? match[2]
    return { index: match[1], operation }
  }

  if (method) {
    const operation = METHOD_OPERATIONS[method.toUpperCase()]
    if (operation) {
      const index = decoded.replace(/^\//, '') || undefined
      return { index, operation }
    }
  }

  return {}
}
