import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const DisplayAcccounts = () => {
    let [accounts, setAccounts] = useState([])

    
    useEffect(() => {
        axios.get('http://localhost:3000/bank').then((res) => {
            setAccounts(res.data)
            console.log(res.data)
        })
    }, [])

    let handleDelete = (id) => {
        let ans = window.confirm("Are u sure u want to delete your account?")
        if (ans) {
            try {
                axios.delete(`http://localhost:3000/bank/${id}`)
                toast.success("Account Deleted")

                setTimeout(()=>{
                    window.location.reload()
                },3000)
                
            } catch (error) {
                toast.error("Something went wrong")
            }
        }
    }

   
    return (
        <div>
            {
                accounts.map((acc) => {
                    console.log(acc)
                    return (
                        <div key={acc.id}>

                            <h2>Account No:{acc.id}</h2>
                            <h2>Account Holder Name:{acc.accountName}</h2>
                            <h3>Account Type:{acc.accountType}</h3>
                            <h3>Balance: ₹{acc.accountBalance}/-</h3>
                            <NavLink to={`/update/${acc.id}`}><button>Update Account Details</button></NavLink>
                            <button onClick={()=>{handleDelete(acc.id)}}>Delete Account</button>
                            <hr />

                        </div>
                    )
                })
            }
        </div>
    )
}

export default DisplayAcccounts
