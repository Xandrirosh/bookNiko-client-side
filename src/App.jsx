import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { setUserDetails } from './store/userSlice';
import SummaryApi from './common/SummaryApi.js';
import Axios from './utils/Axios.js';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { setAllCategory, setLoadingCategory } from "./store/serviceSlice.js"

function App() {
  const dispatch = useDispatch()
  const user = useSelector(state => state.user);

  const fetchUserDatails = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.getUser,
      })
      if (response.data?.user) {
        dispatch(setUserDetails(response.data.user));
        localStorage.setItem('loginData', JSON.stringify({ user: response.data.user }));
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    const storedLogin = localStorage.getItem('loginData');
    if (storedLogin) {
      const parsed = JSON.parse(storedLogin);
      if (parsed?.user) {
        dispatch(setUserDetails(parsed.user)); // Redux will update asynchronously
      }
    } else {
      fetchUserDatails(); // Also dispatches setUserDetails
    }
  }, []);


  const fetchCategories = async () => {
    try {
      dispatch(setLoadingCategory(true))
      const response = await Axios({
        ...SummaryApi.getCategories,
      })

      const { data: responseData } = response

      if (responseData.success) {
        dispatch(setAllCategory(responseData.data))
      }

    } catch (error) {
      AxiosToastError(error)
    } finally {
      dispatch(setLoadingCategory(false))
    }
  }
  useEffect(() => {
    fetchCategories()
  }, [])

  return (
    <section className='font-serif'>
      <main className='lg:min-h-[85vh] min-h-[75vh]'>
        <Outlet />
      </main>
      <Toaster />
    </section>
  )
}

export default App
