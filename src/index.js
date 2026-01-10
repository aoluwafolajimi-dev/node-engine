
import express from 'express';
import userRouter from './routes/userRoutes.js'
import dotenv from 'dotenv'
import mongoose from 'mongoose';
dotenv.config()
const app = express()
mongoose.connect(process.env.MONGO_URI).then(() => console.log('Database connection successful')).catch((err) => console.log(err))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(userRouter)

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})