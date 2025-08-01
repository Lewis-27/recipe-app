import express from 'express'
import errorMiddleware from './middleware/errorMiddleware'
import router from './routes/recipeRoutes'

const app = express()

app.use(express.json())
app.use(express.urlencoded())
app.use(errorMiddleware)

app.use('/', router)

export default app