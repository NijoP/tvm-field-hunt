'use strict'

/**
 * A store has two methods:
 *   read()            -> { log: {version, updatedAt?, entries}, revision }
 *   write(log, revision) -> resolves when saved; throws an error with conflict: true if someone else saved first
 * setStore() lets the local test server use a file instead of GitHub.
 */
const EMPTY = { version: 1, entries: [] }

function storeError(message, extra) {
  return Object.assign(new Error(message), { status: 502 }, extra)
}

function parseLog(raw) {
  let log
  try {
    log = JSON.parse(raw)
  } catch {
    log = null
  }
  // Never treat a damaged file as empty: the next save would erase it.
  if (!log || !Array.isArray(log.entries)) throw storeError('The hunt log file is damaged. Nothing was changed.')
  return log
}

/** One entry per line keeps the private repository's history readable. */
function serialise(log) {
  const lines = log.entries.map((e) => JSON.stringify(e)).join(',\n')
  const updated = log.updatedAt ? `"updatedAt":${JSON.stringify(log.updatedAt)},` : ''
  return `{"version":1,${updated}"entries":[${lines ? `\n${lines}\n` : ''}]}\n`
}

function githubStore() {
  const { GITHUB_TOKEN: token, GITHUB_REPO: repo } = process.env
  const path = process.env.GITHUB_LOG_PATH || 'field_log.json'
  const branch = process.env.GITHUB_BRANCH || 'main'
  if (!token || !repo) {
    throw storeError('Hunt log storage is not set up on the server: GITHUB_TOKEN and GITHUB_REPO are required.', { status: 503 })
  }
  const base = `https://api.github.com/repos/${repo}`
  const file = `${base}/contents/${path.split('/').map(encodeURIComponent).join('/')}`

  async function call(url, options = {}) {
    let response
    try {
      response = await fetch(url, {
        ...options,
        cache: 'no-store',
        signal: AbortSignal.timeout(10000),
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2022-11-28',
          'User-Agent': 'field-hunt-log',
          ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        },
      })
    } catch {
      throw storeError('GitHub could not be reached. Your entries are still saved on the device.')
    }
    return response
  }
  const refused = (response) => {
    const hint = [401, 403, 404].includes(response.status) ? ' Check the token and the repository name.' : ''
    return storeError(`GitHub answered with an error (${response.status}).${hint}`)
  }

  return {
    async read() {
      const response = await call(`${file}?ref=${encodeURIComponent(branch)}`)
      if (response.status === 404) return { log: EMPTY, revision: null }
      if (!response.ok) throw refused(response)
      const body = await response.json()
      let { content, encoding } = body
      if (encoding !== 'base64') {
        // Files over 1 MB come without content.
        const blob = await call(`${base}/git/blobs/${body.sha}`)
        if (!blob.ok) throw refused(blob)
        ;({ content } = await blob.json())
      }
      return { log: parseLog(Buffer.from(content, 'base64').toString('utf8')), revision: body.sha }
    },
    async write(log, revision) {
      const response = await call(file, {
        method: 'PUT',
        body: JSON.stringify({
          message: 'Update hunt log',
          branch,
          content: Buffer.from(serialise(log)).toString('base64'),
          ...(revision ? { sha: revision } : {}),
        }),
      })
      if (response.status === 409 || response.status === 422) {
        throw storeError('The hunt log is being saved by another device. Try again.', { conflict: true })
      }
      if (!response.ok) throw refused(response)
    },
  }
}

let override = null
module.exports = {
  EMPTY,
  parseLog,
  serialise,
  storeError,
  setStore: (store) => (override = store),
  getStore: () => override || githubStore(),
}
