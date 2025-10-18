import {
  createBrowserRouter,
} from "react-router-dom";
import Home from "../pages/Home/Home.jsx";
import RootLayouts from "../layouts/RootLayouts.jsx";
import Register from "../authentication/Register.jsx";
import Login from "../authentication/Login.jsx";
import About from "../pages/about/About.jsx";
import Dashboard from "../user/Dashboard.jsx";
import PrivateRoute from "../privateRoute/PrivateRoute.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts,
    children: [
        {
            index: true,
            Component: Home
        },
        {
          path: "/login",
          Component: Login
        },
        {
          path:"/register",
          Component: Register
        },
        {
          path: "/about",
          Component: About
        },
        {
          path: "/dashboard",
          element: <PrivateRoute><Dashboard/></PrivateRoute>
        }
    ]
  },
]);


export default router;