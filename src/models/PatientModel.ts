import { Schema, model } from "mongoose";
import { PatientI } from "../types/PatientI";

//patient schema
const patientSchema = new Schema<PatientI>({
  name: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  contact: {
    type: Number,
    required: true,
  },
},{
    timestamps:false,
    versionKey:false,
    strict:"throw"
});


//export PatientModel
export const PatientModel=model("patient",patientSchema)