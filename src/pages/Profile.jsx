import { useDispatch, useSelector } from 'react-redux'
import { IoMenu } from 'react-icons/io5';
import { FaUserCircle } from 'react-icons/fa';
import { GoTriangleDown, GoTriangleUp } from 'react-icons/go';
import { useEffect, useState } from 'react';
import UserMenu from '../components/UserMenu';
import SummaryApi from '../common/SummaryApi';
import Axios from '../utils/Axios';
import toast from 'react-hot-toast';
import { setUserDetails } from '../store/userSlice';
import AxiosToastError from '../utils/AxiosToastError';
import FetchUserDetails from '../utils/FetchUserDetails'
import UserProfileAvatarEdit from '../components/UserProfileAvatarEdit';

const Profile = () => {
  const user = useSelector((state) => state?.user);
  const [openUserMenu, setOpenUserMenu] = useState(false);
  const [openProfileAvatarEdit, setProfileAvatarEdit] = useState(false)
  const dispatch = useDispatch()
  const [userData, setUserData] = useState({
    name: user.name,
    email: user.email,
    mobile: user.mobile
  })

  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setUserData({
      name: user.name,
      email: user.email,
      mobile: user.mobile
    })
  }, [user])

  const handleCloseUserMenu = () => setOpenUserMenu(false);

  const handleOnchange = (e) => {
    const { name, value } = e.target

    setUserData((prev) => {
      return {
        ...prev,
        [name]: value
      }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const response = await Axios({
        ...SummaryApi.updateUser,
        data: userData
      })

      const { data: responseData } = response

      if (responseData.success) {
        toast.success(responseData.message)
        const userData = await FetchUserDetails()
        dispatch(setUserDetails(userData.data))
      }
    } catch (error) {
      AxiosToastError(error)
    } finally {
      setLoading(false)
    }
  }
  return (
    <section >
      <div className="border w-full p-1 shadow-2xl flex items-center justify-between rounded h-16">
        <span className='px-4 font-semibold'>
          Hello!👋{user?.name}
          <span className="text-green-500 text-xs bg-green-200 rounded-2xl p-1">
            {user?.role}
          </span>
        </span>
        <div onClick={() => setOpenUserMenu(prev => !prev)} className='flex items-center select-none cursor-pointer lg:hidden'>
          <p><IoMenu size={25} /></p>
          {
            openUserMenu ? (
              <GoTriangleUp size={25} />
            ) : (
              <GoTriangleDown size={25} />
            )
          }
          {
            openUserMenu && (
              <div className='absolute right-0 top-16 z-50 '>
                <div className='bg-black rounded p-4 min-w-32 mx-2'>
                  <UserMenu close={handleCloseUserMenu} />
                </div>
              </div>
            )
          }
        </div>
      </div>

      <div className='mt-6'>
        <div className="space-y-2 border p-3 rounded-md m-2">
          <div className="flex items-center gap-3">
            <div className="w-20 h-20 items-center justify-center rounded-full overflow-hidden drop-shadow-lg">
              {
                user.avatar ? (
                  <img src={user.avatar || ''} alt={user.name} className="w-20 h-20 rounded-full object-cover" />
                ) : (
                  <FaUserCircle size={65} className="w-20 h-20 rounded-full object-cover" />
                )
              }
            </div>

            <div>
              <p className="font-semibold">
                {user.name}
              </p>
              <p className="text-sm">{user.email}</p>
              <p className="text-sm">{user.mobile || '—'}</p>
              <p className="text-sm text-green-700 bg-green-200 w-fit px-2 rounded">
                {user.userId} {user.status}
              </p>
            </div>
  
          </div>
          <button onClick={() => setProfileAvatarEdit(true)} className='text-xs min-w-20 border px-1 py-1 mt-1 rounded-full hover:border-primary-200'>Edit</button>
            {
              openProfileAvatarEdit && (
                <UserProfileAvatarEdit close={() => setProfileAvatarEdit(false)} />
              )
            }
          <div>

          </div>
        </div>

        <div className='p-4'>
          {/**name ,email, mobile change password */}
          <h1 className='text-center font-bold text-2xl'>Edit Your Details</h1>
          <form className='my-4 grid gap-4 border p-2 rounded' onSubmit={handleSubmit} >
            <div className='grid'>
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                placeholder='enter your name'
                className='p-2 bg-blue-50 outline-none border focus-within:border-blue-600 rounded'
                value={userData.name}
                name='name'
                onChange={handleOnchange}
                required
              />
            </div>

            <div className='grid'>
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                placeholder='enter your email'
                className='p-2 bg-blue-50 outline-none border focus-within:border-blue-600 rounded'
                value={userData.email}
                name='email'
                onChange={handleOnchange}
                required
              />
            </div>

            <div className='grid'>
              <label htmlFor="mobile">Mobile:</label>
              <input
                type="number"
                placeholder='enter your mobile'
                className='p-2 bg-blue-50 outline-none border focus-within:border-blue-600 rounded'
                value={userData.mobile}
                name='mobile'
                onChange={handleOnchange}
                required
              />
            </div>

            <button className='border px-4 py-2 font-semibold bg-gray-600 hover:bg-black  text-white  tracking-wide rounded'>
              {
                loading ? 'loading...' : 'Submit'
              }
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Profile