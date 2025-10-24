{
    "name":"",
    "email":"",
     "cart":[ { productId:"",count:}]
}

{
    "productName:"",
    "price":2323,
    
}



Adding product to cart
----------------------
Client req:
   PUT http://localhost:8080/user-api/<user-id>

  {
    "productId":"",
    "count":1
  }

1. Find the User
2. Check cart for the given productId
3. If the product is not there in cart, push it as new element
4. If product found in cart, then increment count by 1 




Implement the following use case
"A doctor has many appointments, and each appointment is linked to a patient."
 
Here are the schemas


// Patient
const patientSchema = new Schema({
  name: String,
  age: Number,
  contact: String
});
// Appointment (embedded in Doctor)
const appointmentSchema = new Schema({
  patientId: { type: Schema.Types.ObjectId, ref: 'patient' },
  date: Date,
  reason: String
});
// Doctor
const doctorSchema = new Schema({
  name: String,
  specialization: String,
  appointments: [appointmentSchema]
});
CRUD Operations to Practice


1. Create a Patient
2. Create an Appointment for a Doctor
3. Get Doctor with Populated Appointments
4. List All Appointments for a Specific Patient
 