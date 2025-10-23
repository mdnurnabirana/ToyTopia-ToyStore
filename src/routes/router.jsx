import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Error from "../components/Error";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AuthLayout from "../layouts/AuthLayout";
import PrivateRoute from "../privateRoute/PrivateRoute";
import SecondLayout from "../layouts/SecondLayout";
import Profile from "../pages/Profile";
import Loading from "../components/Loading";
import AllApps from "../pages/AllApps";
import ToyDetail from "../pages/ToyDetail";
import ForgetPassword from "../pages/ForgetPassword";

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
        element: <Profile />,
      },
      {
        path: "all-toys",
        loader: async () => {
          const res = await fetch("/toys.json");
          return res.json();
        },
        hydrateFallbackElement: <Loading></Loading>,
        element: <AllApps></AllApps>
      },
      {
        path: "toy-detail/:id",
         loader: async () => {
          const res = await fetch("/toys.json");
          return res.json();
        },
        hydrateFallbackElement: <Loading></Loading>,
        element: <ToyDetail />
      }
    ],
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
      {
        path: "forget-password",
        Component: ForgetPassword
      }
    ],
  },
]);

export default router;