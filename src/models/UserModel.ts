
import {Schema,model,Types} from 'mongoose'


//create cart schema
const cartSchema=new Schema({
    productId:{type:Types.ObjectId,ref:'product'},//value of "ref" is name of model
    count:Number
})

//create User schema
const userSchema=new Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    cart:[cartSchema]
},{
    timestamps:false,
    versionKey:false,
    strict:"throw"
})

//create model
export const UserModel=model('user',userSchema)