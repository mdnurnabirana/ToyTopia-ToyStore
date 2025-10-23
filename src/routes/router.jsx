import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Error from "../components/Error";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AuthLayout from "../layouts/AuthLayout";
import PrivateRoute from "../privateRoute/PrivateRoute";
import SecondLayout from "../layouts/SecondLayout";
import Profile from "../pages/Profile";


const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    errorElement: <Error></Error>,
  },
  {
    path: "/private",
    element: (
      <PrivateRoute>
        <SecondLayout />
      </PrivateRoute>
    ),
    children: [
      {
        path: "profile",
        element: <Profile /> 
      },
      {
        path: "about",
        element: <h1>About</h1>
      }
    ]
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
]);

export default router;