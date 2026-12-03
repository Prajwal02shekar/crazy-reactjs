import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { toast } from 'react-toastify'

const Display = () => {
    let [details,setDetails]=useState([])

    useEffect(()=>{
        axios.get('http://localhost:3000/patientRecords')
        .then((res)=>{
            console.log(res.data)
            setDetails(res.data)
        })
    },[])

    let handleDelete=(id)=>{
        let ans=window.confirm("Are u sure u want to delete patient record?")
        if(ans){
            try {
                axios.delete(`http://localhost:3000/patientRecords/${id}`)
                toast.success("Patient Deleted Successfully")
                setTimeout(()=>{
                    window.location.reload();
                },3000)
            } catch (error) {
                toast.error("Someting went wrong")
            }
        }
    }
    return (
        <div>
            <table border={2} cellPadding={10} cellSpacing={10}>
                <thead>
                    <th>Id</th>
                    <th>Patient Name</th>
                    <th> Phone Num</th>
                    <th> Age</th>
                    <th>Gender</th>
                    <th>Reason for Visting</th>

                </thead>
                <tbody>
                    {
                        details.map((patient)=>{
                            console.log(patient)
                            return(
                                <tr key={patient.id}>
                                    <td>{patient.id}</td>
                                    <td>{patient.patientName}</td>
                                    <td>{patient.phNum}</td>
                                    <td>{patient.age}</td>
                                    <td>{patient.gender}</td>
                                    <td>{patient.reason}</td>
                                    <td><NavLink to={`/update/${patient.id}`}>Update</NavLink></td>
                                    <td><button onClick={()=>handleDelete(patient.id)}>Delete</button></td>


                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </div>
    )
}

export default Display
