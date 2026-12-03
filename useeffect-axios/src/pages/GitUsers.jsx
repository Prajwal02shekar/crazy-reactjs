import axios from 'axios'
import React, { useEffect, useState } from 'react'

const GitUsers = () => {
    let [gitusers,setGitUsers]=useState([])

    useEffect(()=>{
        axios.get('https://api.github.com/users')
        .then((res)=>{
            console.log(res.data)
            setGitUsers(res.data)
            // res.data.map((users)=>{
            //     console.log(users)
            // })
        })
    },[])
  return (
    <div>
      {
        gitusers.map((users)=>{
            console.log(users)
            return(
                <div>
                    <h2>{users.login}</h2>
                    <img src={users.avatar_url} alt="" />
                </div>
            )
        })
      }
    </div>
  )
}

export default GitUsers
