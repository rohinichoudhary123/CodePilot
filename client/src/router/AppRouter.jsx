import React from "react";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import AuthLayout from "../layout/AuthLayout";
import { ToastContainer } from "react-toastify";
import HomeLayout from "../layout/HomeLayout";
import PublicRouter from "../componets/PublicRouter";
import ProtectedRouter from "../componets/ProtectedRouter";

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AuthLayout/>,

      // children: [
      //   {
      //     index: true,
      //     element: <AuthLayout />,
      //   },
      // ],
    },

    {
      path: "/home",
      element: <HomeLayout />,

      // children: [
      //   {
      //     index: true,
      //     element: <HomeLayout />,
      //   },
      // ],
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />

      <ToastContainer />
    </>
  );
};

export default AppRouter;
