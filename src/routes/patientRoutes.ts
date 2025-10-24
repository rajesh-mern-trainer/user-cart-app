import exp from 'express'
import expressAsyncHandler from 'express-async-handler'
import { createAppointmentForDoctor, createPatient } from '../controllers/patientControllers';
export const patientRoute=exp.Router()

//create patient route
patientRoute.post("/patient",expressAsyncHandler(createPatient))

//create appointment for a doctor by id
patientRoute.put('/doctor/:doctorId',expressAsyncHandler(createAppointmentForDoctor))