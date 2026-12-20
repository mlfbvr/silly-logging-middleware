const moment = require('moment-timezone')

const log = (request, response, next) => {
  request.timestamp = moment()
  response.on('finish', () => {
    if (process.env.NODE_ENV !== 'test') {
      const requestTime = request.timestamp
      const responseTime = moment()

      const { statusCode, statusMessage } = response
      const duration = responseTime.format('x') - requestTime.format('x')
      const { body, params, query } = request
      const userAgent = request.get('User-Agent') || 'unknown'

      console.log(JSON.stringify({
        environment: process.env.NODE_ENV ?? 'production',
        app: process.env.APP ?? 'unknown',
        timestamp: responseTime,
        userAgent,
        details: {
          url: request.originalUrl,
          ...body,
          ...params,
          ...query,
          password: undefined,
        },
        statusCode,
        statusMessage,
        duration,
      }))
    }
  })
  next()
}

module.exports = log
