import {Schema,model} from 'mongoose'

//create product schema
const productSchema=new Schema({
    productName:{
        type:String,
        required:true
    },
   price:{
    type:Number,
    required:true
   }
},{
    timestamps:false,
    versionKey:false,
    strict:"throw"
})

//create model
export const ProductModel=model("product",productSchema)