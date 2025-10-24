import {Request,Response} from 'express'
import { PatientModel } from '../models/PatientModel';
import { DoctorModel } from '../models/DoctorModel';

//create new patient
export const createPatient=async(req:Request,res:Response)=>{
    //get patient
    let newPatient=req.body;
    //create patient document
    const newPatientDoc=new PatientModel(newPatient)
    //save
    await newPatientDoc.save()
    //res
    res.status(201).json({message:"New patient created successfully"})
}



//create appointment for a doctor
export const createAppointmentForDoctor=async(req:Request,res:Response)=>{
    //get appointmentObj from req
    let appointmentObj=req.body;
    //get doctor id from url path
    let did=req.params['doctorId']
    //check the patient already booked appointment with this doctor
    let existingAppointment=await DoctorModel.findOne({_id:did,"appointments.patientId":appointmentObj.patientId})
    //if it is not null, means the appoitment already scheduled with that doctor
    if(existingAppointment!==null){
        res.status(409).json({message:"Appointment already scheduled"})
    }else{
        await DoctorModel.findByIdAndUpdate(did,{$push:{appointments:appointmentObj}})
        res.status(200).json({message:"Appointment confirmed"})
    }
}