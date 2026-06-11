require('dotenv').config()
const express = require('express')
const app = express()

const cors = require('cors')

app.use(express.json())
app.use(cors())

const connectDB = require('./db/connect')
const notFound = require('./middlewares/notFound')
const tasksRouter = require('./routes/tasks')
const authRouter = require('./routes/auth')
const authMiddleware = require('./middlewares/authMiddleware')

app.use('/tasks', authMiddleware, tasksRouter)
app.use('/auth', authRouter)
app.use(notFound)

const port = process.env.PORT || 3000

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI)
    app.listen(port, () => {
      console.log(`Server is listening on port ${port}`)
    })
  } catch (error) {
    console.log(error)
  }
}

start()
