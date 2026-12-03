import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
        <aside className="logo">
            <h2>Hospital</h2>
        </aside>
        <aside className="menu">
            <NavLink to='/'>Home Page</NavLink>
            <NavLink to='/add'>Add Patient</NavLink>
            <NavLink to='/display'>Display Patient Details</NavLink>
            <NavLink to='/update'>Update Patient </NavLink>
        </aside>
    </nav>
  )
}

export default Navbar
