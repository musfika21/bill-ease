import { createBrowserRouter } from "react-router";
import Layout from "../MainLayout/Layout";
import Home from "../Pages/Home/Home";
import Bills from "../Pages/Bills/Bills";
import Profile from "../Pages/Profile/Profile";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Layout,
        children: [
            {
                index:true,
                Component: Home
            },
            {
                path: "/bills",
                Component: Bills
            },
            {
                path: "/profile",
                Component: Profile
            },
            {
                path: "/login",
                Component: Login
            },
            {
                path: "/register",
                Component: Register
            },
            {

            }
        ]
    }
])
