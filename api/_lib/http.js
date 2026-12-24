'use strict'

const MAX_BODY = 1024 * 1024

function send(res, status, body) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(body))
}

function badRequest(message) {
  return Object.assign(new Error(message), { status: 400 })
}

/** Works on Vercel (which may have parsed the body already) and on a plain Node server. */
async function readJson(req) {
  let body
  try {
    body = req.body
  } catch {
    throw badRequest('The request body is not valid JSON.')
  }
  if (body === undefined) {
    const chunks = []
    let size = 0
    for await (const chunk of req) {
      size += chunk.length
      if (size > MAX_BODY) throw Object.assign(new Error('The request is too large.'), { status: 413 })
      chunks.push(chunk)
    }
    body = Buffer.concat(chunks).toString('utf8')
  }
  if (Buffer.isBuffer(body)) body = body.toString('utf8')
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      throw badRequest('The request body is not valid JSON.')
    }
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw badRequest('Send a JSON object.')
  return body
}

module.exports = { send, readJson, badRequest }
