import exp from 'express'
export const productRoute=exp.Router()
import expressAsyncHansler from 'express-async-handler'
import { readAllProducts } from '../controllers/productControllers'

//route to read all products
productRoute.get("/products",expressAsyncHansler(readAllProducts))