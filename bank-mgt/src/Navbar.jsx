import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
        <aside className="logo">
            <h2>Bank</h2>
        </aside>
        <aside className="menu">
            <NavLink to="/"></NavLink>
            <NavLink to='/create'>Create Account</NavLink>
            <NavLink to='/display'>Display Account</NavLink>
            <NavLink to='/update'>Update Account</NavLink>
        </aside>
    </nav>
  )
}

export default Navbar
