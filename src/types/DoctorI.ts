import { AppointmentI } from "./AppointmentI";

export interface DoctorI{
    name:string;
    specialization:string;
    appointments:[AppointmentI]
}