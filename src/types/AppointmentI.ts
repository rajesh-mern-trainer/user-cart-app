import {Types} from 'mongoose'

export interface AppointmentI{
    patientId:Types.ObjectId;
    date:Date,
    reason:string
}