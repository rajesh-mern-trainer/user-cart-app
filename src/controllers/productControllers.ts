import {Request,Response} from 'express'
import { ProductModel } from '../models/ProductModel'

export const readAllProducts=async(req:Request,res:Response)=>{
    //Get all products from DB
    let productsList=await ProductModel.find()
    //Send res
    res.status(200).json({message:"All products",payload:productsList})
}   