import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Error from "../components/Error";

const router = createBrowserRouter([
    {
        path: "/",
        Component: HomeLayout,
        errorElement: <Error></Error>
    }
]);

export default router;