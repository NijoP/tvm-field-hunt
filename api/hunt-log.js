'use strict'

const { send, readJson } = require('./_lib/http')
const { isConfigured, hasSession } = require('./_lib/session')
const { cleanBatch, merge } = require('./_lib/entries')
const { getStore } = require('./_lib/store')

const RETRIES = 4

const reply = (log) => ({ entries: log.entries, updatedAt: log.updatedAt || null })

async function save(accepted) {
  const store = getStore()
  for (let attempt = 0; ; attempt++) {
    const { log, revision } = await store.read()
    const entries = merge(log.entries, accepted)
    if (!entries) return log
    const next = { version: 1, updatedAt: new Date().toISOString(), entries }
    try {
      await store.write(next, revision)
      return next
    } catch (error) {
      if (!error.conflict || attempt >= RETRIES) throw error
      await new Promise((resolve) => setTimeout(resolve, 150 * 2 ** attempt + Math.random() * 150))
    }
  }
}

module.exports = async function huntLog(req, res) {
  if (!isConfigured()) {
    return send(res, 503, { error: 'Sign-in is not set up on the server: SESSION_SECRET is required when DASHBOARD_PIN is set.' })
  }
  if (!hasSession(req)) return send(res, 401, { error: 'Sign in with the PIN first.' })
  try {
    if (req.method === 'GET') return send(res, 200, reply((await getStore().read()).log))
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'GET, POST')
      return send(res, 405, { error: 'Method not allowed.' })
    }
    const { accepted, rejected } = cleanBatch((await readJson(req)).entries)
    if (rejected.length && !accepted.length) {
      return send(res, 400, { error: `Not saved: ${rejected[0].reason}.`, rejected })
    }
    return send(res, 200, { ...reply(await save(accepted)), rejected })
  } catch (error) {
    // Only errors written in this project have a status, so nothing internal reaches the client.
    if (error.status) return send(res, error.status, { error: error.message })
    console.error('hunt-log failed:', error.name)
    return send(res, 500, { error: 'The hunt log failed unexpectedly. Your entries are still saved on the device.' })
  }
}
