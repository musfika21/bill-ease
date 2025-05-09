import { createBrowserRouter } from "react-router";
import Layout from "../MainLayout/Layout";
import Home from "../Pages/Home/Home";
import Bills from "../Pages/Bills/Bills";
import Profile from "../Pages/Profile/Profile";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import BillCardDetails from "../components/BillCardDetails/BillCardDetails";
import BillDetails from "../components/BillDetails/BillDetails";
import PrivateRoutes from "./PrivateRoute/PrivateRoute";
import ErrorPage from "../components/ErrorPage/ErrorPage";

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
                element: <PrivateRoutes><Bills></Bills></PrivateRoutes>,
                // Component: Bills,
                hydrateFallbackElement: <div className="flex items-center justify-center h-100vh">
                    <span className="loading loading-bars loading-xl"></span>
                </div>,
                loader: () => fetch('/bills.json')
            },
            {
                path: "/bills/:id",
                Component: BillCardDetails,
                hydrateFallbackElement: <div className="flex items-center justify-center h-100vh">
                    <span className="loading loading-bars loading-xl"></span>
                </div>,
                loader: () => fetch('/bills.json')
            },
            {
                path: "/profile",
                element: <PrivateRoutes><Profile></Profile></PrivateRoutes>
                // Component: Profile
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
            path: "/*",
            Component: ErrorPage
            }
        ]
    },
    {
            path: "/*",
            Component: ErrorPage
        }
])
