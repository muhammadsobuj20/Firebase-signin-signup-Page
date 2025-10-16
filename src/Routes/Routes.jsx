import { createBrowserRouter } from "react-router";
import MeinLayout from "../Layout/MeinLayout";
import Home from "../Components/Pages/Home";
import About from "../Components/Pages/About";
import Profile from "../Components/Pages/Profile";
import Signin from "../Components/Pages/Signin";
import Signup from "../Components/Pages/Signup";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <MeinLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },

      {
        path: "/Profile",
        element: <Profile />,
      },

      {
        path: "/signin",
        element: <Signin />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
    ],
  },
]);
