import {Schema,model,Types} from 'mongoose'
import { AppointmentI } from '../types/AppointmentI'

export const appointmentSchema=new Schema<AppointmentI>({
    patientId:{
        type:Schema.Types.ObjectId,
        ref:'patient'
    },
    date:{
        type:Date,
        required:true,
        default:Date.now()
    },
    reason:{
        type:String,
        required:true
    }
},{
    timestamps:false,
    versionKey:false,
    strict:"throw"
})


//export AppiontmentModel
export const AppiontmentModel=model("appointment",appointmentSchema)