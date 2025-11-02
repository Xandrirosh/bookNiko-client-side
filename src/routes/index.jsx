import { createBrowserRouter } from "react-router-dom";
import App from '../App'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Home from '../pages/Home'
import Services from "../pages/Services";
import Booking from "../pages/Booking";
import Profile from "../pages/Profile";
import Specialist from '../pages/Specialist'
import UploadServices from '../pages/UploadServices'
import UploadSpecialist from "../pages/UploadSpecialist";
import ServiceCategory from "../pages/ServiceCategory";
import ServiceDispalyPage from "../pages/ServiceDispalyPage";

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: '/',
                element: <Login />
            },
            {
                path: '/register',
                element: <Register />
            },
            {
                path: '/home',
                element: <Home />
            },
            {
                path: '/service',
                element: <Services />
            },
            {
                path: '/service/:serviceId',
                element: <ServiceDispalyPage />
            },
            {
                path: '/booking',
                element: <Booking />
            },
            {
                path: '/profile',
                element: <Profile />
            },
            {
                path: '/specialist',
                element: <Specialist />
            },
            {
                path: '/upload-service',
                element: <UploadServices />
            },
            {
                path: '/upload-specialist',
                element: <UploadSpecialist />
            },
            {
                path: '/service-category',
                element: <ServiceCategory />
            }
        ]
    }
])

export default router