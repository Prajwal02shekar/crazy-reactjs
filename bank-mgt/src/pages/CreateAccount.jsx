import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const CreateAccount = () => {

    let [accountData, setAccountData] = useState({
        accountName: "",
        accountType: "Savings",
        accountBalance: ""
    })

    let navigate=useNavigate();

    let handleChange = (e) => {
        setAccountData({ ...accountData, [e.target.name]: e.target.value })
    }
    let handleSubmit = (e) => {
        e.preventDefault();
        console.log(accountData)
        console.log("Form Data")

        try {
            axios.post("http://localhost:3000/bank", accountData)
            toast.success("Account Created Successfully")

            navigate('/display')
        } catch (error) {
            toast.error("Somethingb went wrong")
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <fieldset>
                <legend>Create Account</legend>
                <label htmlFor="accountName">Enter Account Holder Name:</label>
                <input type="text" placeholder='Enter Account Holder Name' onChange={handleChange} name='accountName' required /><br /><br />
                <label htmlFor="accountType">Select Account Type:</label>
                <select name="accountType" id="accountType" onChange={handleChange}>
                    <option value="Savings">Savings</option>
                    <option value="Current">Current</option>
                    <option value="Credit">Credit</option>
                </select>
                <br /><br />
                <label htmlFor="accountBalance">Enter Initial Balance:</label>
                <input type="number" onChange={handleChange} placeholder='Enter Initial Balance:' id='accountBalance' name='accountBalance' required />

                <br /><br />
                <button>Create Account</button>
                <button>Reset</button>


            </fieldset>
        </form>
    )
}

export default CreateAccount
