import { useState } from 'react'
import { Link } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaFacebookF, FaGoogle, FaApple } from 'react-icons/fa';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import toast from 'react-hot-toast';
import AxiosToastError from '../utils/AxiosToastError';
import FetchUserDetails from '../utils/FetchUserDetails'
import { useDispatch } from 'react-redux';
import { setUserDetails } from '../store/userSlice';
import { useNavigate } from 'react-router-dom';


const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate();

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleOnSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await Axios({
        ...SummaryApi.login,
        data: formData
      })

      if (response.data.error) {
        toast.error(response.data.message)
      }

      if (response.data.success) {
        toast.success(response.data.message)
        localStorage.setItem('accessToken', response.data.data.accessToken)
        localStorage.setItem('refreshToken', response.data.data.refreshToken)

        const userDetails = await FetchUserDetails()
        dispatch(setUserDetails(userDetails.data))
        localStorage.setItem('loginData', JSON.stringify({ user: userDetails.data }));
        setFormData({
          email: '',
          password: ''
        })

        navigate('/home')
      }
    } catch (error) {
      AxiosToastError(error)
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6 space-y-6">
        <h2 className="text-2xl font-bold text-center">Hi, Welcome! 👋</h2>

        <form className="space-y-4" onSubmit={handleOnSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email ID</label>
            <input
              type="email"
              name="email"
              id="email"
              value={formData.email}
              onChange={handleOnChange}
              placeholder="e.g. xandrirosh@gmail.com"
              className="mt-1 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <div className="mt-1 flex items-center border rounded-lg px-4">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                id="password"
                value={formData.password}
                onChange={handleOnChange}
                placeholder="••••••••"
                className="w-full py-2 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                className="text-gray-500 ml-2"
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </button>
            </div>
            <Link to="/forgot-password" className="block text-right text-sm text-blue-600 hover:underline mt-1">
              Forgot password?
            </Link>
          </div>
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-lg font-semibold transition ${loading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
          >
            {loading ? 'Logging in...' : 'Log in'}
          </button>

        </form>

        <div className="text-center text-gray-500">Or with</div>
        <div className="flex justify-center space-x-4 ">
          <div className='border-2 p-2 shadow-2xl hover:text-blue-700'>
            <FaFacebookF />
          </div>
          <div className='border-2 p-2 shadow-2xl hover:text-blue-700'>
            <FaGoogle />
          </div>
          <div className='border-2 p-2 shadow-2xl hover:text-blue-700'>
            <FaApple />
          </div>
        </div>

        <div className="text-center text-sm text-gray-600">
          Don’t have an account?{' '}
          <Link to="/register" className="text-blue-600 hover:underline">
            Sign up
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Login