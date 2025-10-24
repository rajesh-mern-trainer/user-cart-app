import {Router} from 'express'
import expressAsyncHandler from 'express-async-handler'
import {  createDoctor, readDoctorById } from '../controllers/doctorControllers'
export const doctorRoute=Router()

//create doctor route
doctorRoute.post("/doctor",expressAsyncHandler(createDoctor))

//read doctor route
doctorRoute.get("/doctor/:doctorId",expressAsyncHandler(readDoctorById))