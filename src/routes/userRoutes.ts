import exp from 'express'
export const userRoute=exp.Router()
import expressAsyncHansler from 'express-async-handler'
import { addToCart, readUserByName } from '../controllers/userControllers'

//to read user by id
userRoute.get("/user/:userId",expressAsyncHansler(readUserByName))

//to add a Product to cart
userRoute.put("/user/:userId",expressAsyncHansler(addToCart))