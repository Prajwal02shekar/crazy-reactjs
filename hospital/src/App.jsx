import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout'
import HomePage from './pages/HomePage'
import AddPatient from './pages/AddPatient'
import Display from './pages/Display'
import UpdatePatient from './pages/UpdatePatient'
import { ToastContainer } from 'react-toastify'

const App = () => {

    let router=createBrowserRouter([
      {
        path:'/',
        element:<Layout/>,
        children:[
            {
                path:'/',
                element:<HomePage/>
            },
            {
                path:'/add',
                element:<AddPatient/>
            },
            {
                path:'/display',
                element:<Display/>
            },
            {
                path:'/update/:id',
                element:<UpdatePatient/>
            },
            
        ]
      }  
    ])
  return (
    <div>
      <RouterProvider router={router}>

      </RouterProvider>
      <ToastContainer/>
    </div>
  )
}

export default App
