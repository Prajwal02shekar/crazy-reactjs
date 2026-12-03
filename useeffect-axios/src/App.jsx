import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout'
import HomePage from './pages/HomePage'
import Users from './pages/Users'
import GitUsers from './pages/GitUsers'
import Products from './pages/Products'
import Login from './pages/Login'
import Register from './pages/Register'

const App = () => {
    let router = createBrowserRouter([
        {
            path: '/',
            element: <Layout />,
            children: [
                {
                    path: '/',
                    element: < HomePage />,
                },
                {
                    path: '/users',
                    element: <Users />
                },
                {
                    path: '/gitusers',
                    element: < GitUsers />,
                },
                {
                    path: '/products',
                    element: <Products />
                },
                {
                    path: '/login',
                    element: < Login />,
                },
                {
                    path: '/register',
                    element: <Register />
                }
            ]
        }
    ])
    return (
        <RouterProvider router={router}>

        </RouterProvider>
    )
}

export default App
