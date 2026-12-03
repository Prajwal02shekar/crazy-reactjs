import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

const UpdatePatient = () => {

    let [patient,setPatient]=useState({})
    let {id}=useParams()
    useEffect(()=>{
        axios.get(`http://localhost:3000/patientRecords/${id}`).then((res)=>{
            console.log(res.data)
            setPatient(res.data)
        })
    },[id])

    let handleChange=(e)=>{
        setPatient({...patient,[e.target.name]:e.target.value})
    }
    let navigate=useNavigate()
    let handleSubmit=(e)=>{
        e.preventDefault();

        try {
            axios.put(`http://localhost:3000/patientRecords/${id}`,patient)
            toast.success("Patient Data Updated")

            setTimeout(()=>{
                navigate('/display')
            },3000)
        } catch (error) {
            toast.error("Someting went wrong")
        }
    }
    return (
        <form onSubmit={handleSubmit}>
            <fieldset>
                <legend>Update Patient</legend>
                <label htmlFor="patientName">Enter Patient Name:</label>
                <input type="text" onChange={handleChange} placeholder='Enter Patient Name' value={patient.patientName} id='patientName' name='patientName' required /><br /><br />
                <label htmlFor="age">Age:</label>
                <input type="number" id='age' onChange={handleChange} name='age' value={patient.age} placeholder='Age' required /><br /><br />
                <label htmlFor="phNum">Enter Ph Num:</label>
                <input type="tel" onChange={handleChange} minLength={10} maxLength={10} value={patient.phNum} id='phNum' name='phNum' placeholder='Enter Ph Num' required /><br /><br />
                <label htmlFor="gender"> Select Gender</label>
                <input type="radio" onChange={handleChange} value="male" name='gender' />Male
                <input type="radio" onChange={handleChange} value="female" name='gender' />Female
                <input type="radio" onChange={handleChange} value="others" name='gender' />Others
                <br /><br />
                <label htmlFor="reason">Enter Reason for Visit</label>
                <textarea name="reason" onChange={handleChange} value={patient.reason} id="reason"></textarea>
                <br /><br />
                <button>Update</button>
                <button>Reset</button>
            </fieldset>
        </form>
    )
}

export default UpdatePatient
