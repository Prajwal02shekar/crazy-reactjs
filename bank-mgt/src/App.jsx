import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout'
import Home from './pages/Home'
import CreateAccount from './pages/CreateAccount'
import DisplayAcccounts from './pages/DisplayAcccounts'
import UpdateAccount from './pages/UpdateAccount'
import { ToastContainer } from 'react-toastify'

const App = () => {
    let router=createBrowserRouter([
        {
            path:'/',
            element:<Layout/>,
            children:[
                {
                    path:'/',
                    element:<Home/>
                },
                 {
                    path:'/create',
                    element:<CreateAccount/>
                },
                 {
                    path:'/display',
                    element:<DisplayAcccounts/>
                },
                 {
                    path:'/update/:id',
                    element:<UpdateAccount/>
                },
            ]
        }
    ])
  return (
    <div>
        <ToastContainer/>
        <RouterProvider router={router}>


    </RouterProvider>
    </div>
  )
}

export default App
