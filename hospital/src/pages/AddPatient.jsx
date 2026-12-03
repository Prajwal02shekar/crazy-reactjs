import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const AddPatient = () => {

    let [patient,setPatient]=useState({
       patientName:"",
       age:"",
       phNum:"",
       gender:"",
       reason:"" 
    })
    let naviagte=useNavigate()
    let handleChange=(e)=>{
        setPatient({...patient,[e.target.name]:e.target.value})
    }

    let handleSubmit=(e)=>{
        e.preventDefault();
        console.log(patient)

        try {
           axios.post('http://localhost:3000/patientRecords',patient)
           toast.success("Patient added successfully")
           
           setTimeout(()=>{
            naviagte('/display')
           },3000)
        } catch (error) {
            toast.error("Something went wrong")
        }
    }
  return (
   <form onSubmit={handleSubmit}>
    <fieldset>
        <legend>Add Patient</legend>
        <label htmlFor="patientName">Enter Patient Name:</label>
        <input type="text" placeholder='Enter Patient Name' onChange={handleChange} id='patientName' name='patientName' required /><br /><br />
        <label htmlFor="age">Age:</label>
        <input type="number" id='age' name='age' placeholder='Age' onChange={handleChange} required /><br /><br />
        <label htmlFor="phNum">Enter Ph Num:</label>
        <input type="tel" minLength={10} maxLength={10} id='phNum' onChange={handleChange} name='phNum' placeholder='Enter Ph Num' required /><br /><br />
        <label htmlFor="gender"> Select Gender</label>
        <input type="radio" onChange={handleChange} value="male" name='gender'/>Male
        <input type="radio" onChange={handleChange} value="female" name='gender'/>Female
        <input type="radio" onChange={handleChange} value="others" name='gender'/>Others
        <br /><br />
        <label htmlFor="reason">Enter Reason for Visit</label>
        <textarea name="reason" onChange={handleChange} id="reason"></textarea>
        <br /><br />
        <button>Add</button>
        <button>Reset</button>
    </fieldset>
   </form>
  )
}

export default AddPatient
