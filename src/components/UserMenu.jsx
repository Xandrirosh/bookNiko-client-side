import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import SummaryApi from '../common/SummaryApi'
import { toast } from 'react-hot-toast';
import Axios from '../utils/Axios'
import AxiosToastError from '../utils/AxiosToastError'
import { logout } from '../store/userSlice';
import { FiLogOut } from "react-icons/fi";
import isAdmin from '../utils/isAdmin';

const UserMenu = ({ close }) => {
    const user = useSelector((state) => state?.user)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = async () => {
        try {
            const response = await Axios({
                ...SummaryApi.logout
            })

            if (response.data.success) {
                if (close) {
                    close()
                }
                dispatch(logout())
                localStorage.clear()
                toast.success(response.data.message)
                navigate('/')
            }
        } catch (error) {
            AxiosToastError(error)
        }
    }
    const handleCloseDashboard = () => {
        if (close) {
            close()
        }
    }
    return (
        <section>
            <div className='grid gap-1 text-white'>
                <Link onClick={handleCloseDashboard} to={"/home"} className='px-2 hover:bg-orange-200'>Home</Link>
                <Link onClick={handleCloseDashboard} to={"/service"} className='px-2 hover:bg-orange-200'>Services</Link>
                 {
                    isAdmin(user.role) && (
                        <Link onClick={handleCloseDashboard} to={"/service-category"} className='px-2 hover:bg-orange-200'>Categorical Services</Link>

                    )
                }
                {
                    isAdmin(user.role) && (

                        <Link onClick={handleCloseDashboard} to={"/specialist"} className='px-2 hover:bg-orange-200'>Specialist</Link>
                    )
                }
                {
                    isAdmin(user.role) && (
                        <Link onClick={handleCloseDashboard} to={"/upload-service"} className='px-2 hover:bg-orange-200'>Upload Service</Link>

                    )
                }
                {
                    isAdmin(user.role) && (
                        <Link onClick={handleCloseDashboard} to={"/upload-specialist"} className='px-2 hover:bg-orange-200'>Upload Specialist</Link>

                    )
                }
                <button onClick={handleLogout} className='text-white hover:text-blue-600 cursor-pointer flex items-center gap-1'>
                    <p>Logout</p>
                    <FiLogOut />
                </button>
            </div>
        </section>
    )
}

export default UserMenu