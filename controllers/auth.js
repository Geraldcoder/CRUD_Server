const User = require('../models/auth')
const bcrypt = require('bcrypt')
const { StatusCodes } = require('http-status-codes')

// const login = async (req, res) => {
//   const { username, password } = req.body
//   if (!username || !password) {
//     res.status(400).json({ msg: 'Username and password cannot be blank' })
//   }

//   const id = new Date().getTime()
//   const token = jwt.sign({ username, id }, 'jwtSecret', { expiresIn: '30d' })

//   res.status(200).json({ msg: token })
// }

// const dashboard = async (req, res) => {
//   const authHeader = req.headers.authorization

//   const token = authHeader.split(' ')[1]

//   const decoded = jwt.verify(token, 'jwtSecret')
//   req.user = { username: decoded.username, id: decoded.id }
//   const { username } = req.user

//   const randomNumber = Math.random() * 100

//   res.status(200).json({
//     msg: `Hello ${username}, Your lucky number is ${randomNumber}`,
//   })
// }

const register = async (req, res) => {
  const { email, username, password } = req.body

  const salt = await bcrypt.genSalt(10)
  const hashedPassword = await bcrypt.hash(password, salt)
  const hashedUser = { email, username, password: hashedPassword }
  const user = await User.create({ ...hashedUser })
  const token = user.getJWT()

  res.status(StatusCodes.CREATED).json({ id: user._id, token })
}

const login = async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) {
    res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ msg: 'Please provide valid credentials' })
  }
  const user = await User.findOne({ email })
  if (!user) {
    res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ msg: 'No account matches the provided email' })
  }
  const isPasswordCorrect = await user.comparePassword(password)
  if (!isPasswordCorrect) {
    res.status(StatusCodes.UNAUTHORIZED).json({ msg: 'Incorrect password' })
  }
  const token = user.getJWT()
  res.status(StatusCodes.ACCEPTED).json({ id: user._id, token })
}

module.exports = { register, login }
