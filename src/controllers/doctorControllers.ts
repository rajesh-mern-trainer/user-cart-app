import {Request,Response} from 'express'
import { DoctorModel } from '../models/DoctorModel';

//create doctor
export const createDoctor=async(req:Request,res:Response)=>{
    //get doctor obj
    let newDoctor=req.body;
    //create doctor doc
    const doctorDoc=new DoctorModel(newDoctor)
    //save
    await doctorDoc.save()
    //res
    res.status(201).json({message:"New doctor created successfully"})
}

//Read a Doctor by ID
export const readDoctorById=async(req:Request,res:Response)=>{
    //get doctor if from url path
    let did=req.params!['doctorId']
    //read doctor doc
    let doctorObj=await DoctorModel.findById(did).populate("appointments.patientId")
    //send res
    res.status(200).json({message:"doctor",payload:doctorObj})
}