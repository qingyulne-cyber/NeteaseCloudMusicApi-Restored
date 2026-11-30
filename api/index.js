
'use strict'

const { ensureAnonymousToken } = require('../app')

ensureAnonymousToken()

const { constructServer } = require('../server')

let appPromise

module.exports = async (req, res) => {
  try {
    if (!appPromise) {
      appPromise = constructServer()
    }

    const app = await appPromise
    return app(req, res)
  } catch (error) {
    console.error('API initialization failed:', error)

    return res.status(500).json({
      code: 500,
      message: 'API initialization failed'
    })
  }
}
