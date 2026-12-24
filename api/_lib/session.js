'use strict'

const { createHash, createHmac, timingSafeEqual } = require('node:crypto')

const COOKIE = 'tvm_session'
const MAX_AGE = 30 * 24 * 60 * 60

/** With no DASHBOARD_PIN set the hunt log is open: no sign-in. Only safe where strangers cannot reach the server. */
const isOpen = () => !process.env.DASHBOARD_PIN

const isConfigured = () => isOpen() || Boolean(process.env.SESSION_SECRET)

/** Hash both sides first, so neither the length nor the content of the secret affects the timing. */
function safeEqual(a, b) {
  const digest = (v) => createHash('sha256').update(String(v)).digest()
  return timingSafeEqual(digest(a), digest(b))
}

/** The PIN is part of the signed text, so changing the PIN signs every device out. */
function sign(expiry) {
  return createHmac('sha256', process.env.SESSION_SECRET)
    .update(`${expiry}.${process.env.DASHBOARD_PIN}`)
    .digest('hex')
}

const cookie = (value, maxAge) => `${COOKIE}=${value}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${maxAge}`

function sessionCookie() {
  const expiry = Math.floor(Date.now() / 1000) + MAX_AGE
  return cookie(`${expiry}.${sign(expiry)}`, MAX_AGE)
}

function hasSession(req) {
  if (isOpen()) return true
  if (!isConfigured()) return false
  const pair = String(req.headers.cookie || '')
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${COOKIE}=`))
  const match = /^(\d{1,12})\.([0-9a-f]{64})$/.exec(pair ? pair.slice(COOKIE.length + 1) : '')
  if (!match) return false
  return safeEqual(match[2], sign(match[1])) && Number(match[1]) > Date.now() / 1000
}

module.exports = { isOpen, isConfigured, safeEqual, sessionCookie, clearedCookie: () => cookie('', 0), hasSession }
