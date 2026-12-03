import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

const UpdateAccount = () => {

    let {id}=useParams()
    let [accounts,setAccounts]=useState({})

    let navigate=useNavigate();

    useEffect(()=>{
        axios.get(`http://localhost:3000/bank/${id}`)
        .then((res)=>{
            console.log(res.data)
            setAccounts(res.data)
        })
    },[id])

    let handleChange=(e)=>{
        setAccounts({...accounts,[e.target.name]:e.target.value})
    }
    let handleSubmit=(e)=>{
        e.preventDefault();
        console.log(accounts)

        axios.put(`http://localhost:3000/bank/${id}`,accounts)
        toast.success("Accounts Data updated")


        navigate('/display')

    }
  return (
    <form  onSubmit={handleSubmit}>
            <fieldset>
                <legend>Update Account</legend>
                <label htmlFor="accountName">Enter Account Holder Name:</label>
                <input type="text" onChange={handleChange} placeholder='Enter Account Holder Name' value={accounts.accountName}  name='accountName' required /><br /><br />
                <label htmlFor="accountType" >Select Account Type:</label>
                <select name="accountType" onChange={handleChange} id="accountType" value={accounts.accountType}>
                    <option value="Savings">Savings</option>
                    <option value="Current">Current</option>
                    <option value="Credit">Credit</option>
                </select>
                <br /><br />
                <label htmlFor="accountBalance">Enter Initial Balance:</label>
                <input type="number" onChange={handleChange}  value={accounts.accountBalance} placeholder='Enter Initial Balance:' id='accountBalance' name='accountBalance' required />

                <br /><br />
                <button>Update Account</button>
                <button>Reset</button>


            </fieldset>
        </form>
  )
}

export default UpdateAccount
