import React from 'react'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import AuthLayout from '../layout/AuthLayout';
import { ToastContainer } from 'react-toastify';
import HomeLayout from '../layout/HomeLayout';


const AppRouter = () => {
      

    const router = createBrowserRouter([
          {
            path:"/",
            element:<AuthLayout/>      
          },

          {
            path:"/home",
            element:<HomeLayout/>
          }
    ])

   return (
    <>
      <RouterProvider router={router} />

      <ToastContainer />
    </>
  );
}

export default AppRouter