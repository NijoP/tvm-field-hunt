'use strict'

const { send, readJson } = require('./_lib/http')
const { isOpen, isConfigured, safeEqual, sessionCookie, clearedCookie, hasSession } = require('./_lib/session')

const FAILURE_DELAY_MS = 400

module.exports = async function auth(req, res) {
  if (isOpen()) return send(res, 200, { authenticated: true, open: true })
  if (!isConfigured()) {
    return send(res, 503, { error: 'Sign-in is not set up on the server: SESSION_SECRET is required when DASHBOARD_PIN is set.' })
  }
  if (req.method === 'GET') return send(res, 200, { authenticated: hasSession(req) })
  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', clearedCookie())
    return send(res, 200, { authenticated: false })
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST, DELETE')
    return send(res, 405, { error: 'Method not allowed.' })
  }

  let pin
  try {
    ;({ pin } = await readJson(req))
  } catch (error) {
    return send(res, error.status || 400, { error: error.message })
  }
  if (typeof pin !== 'string' || !safeEqual(pin, process.env.DASHBOARD_PIN)) {
    await new Promise((resolve) => setTimeout(resolve, FAILURE_DELAY_MS))
    return send(res, 401, { authenticated: false, error: 'Wrong PIN.' })
  }
  res.setHeader('Set-Cookie', sessionCookie())
  return send(res, 200, { authenticated: true })
}
