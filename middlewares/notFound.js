const { StatusCodes } = require('http-status-codes')

const notFound = (req, res) => {
  res.status(StatusCodes.NOT_FOUND).json('Route does not exits')
}

module.exports = notFound
