import {Schema,model} from 'mongoose'
import { DoctorI } from '../types/DoctorI'
import { appointmentSchema } from './AppointmentModel'

const doctorSchema=new Schema<DoctorI>({
    name:{
        type:String,
        required:true
    },
    specialization:{
        type:String,
        required:true
    },
    appointments:[appointmentSchema]
})


//export DoctorModel
export const DoctorModel=model("doctor",doctorSchema)