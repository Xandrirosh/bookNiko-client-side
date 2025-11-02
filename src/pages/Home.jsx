import logo from '../assets/barbershoplogo.jpg'
import banner1 from '../assets/banner1.jpg'
import banner2 from '../assets/banner2.jpg'
import banner3 from '../assets/banner3.jpg'
import { useState } from 'react';
import { useEffect } from 'react';
import Footer from '../components/Footer';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux'

const Home = () => {
  const loadingCategory = useSelector(state => state.service.loadingCategory)
  const categoryData = useSelector(state => state.service.allCategory)
  const navigate = useNavigate()
  const handleRedirectProductListPage = (id, cat) => {
    navigate(`/services?category=${id}&cat=${cat}`)
  }

  const banners = [banner1, banner2, banner3];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className='bg-gray-100'>
      <div className='grid gap-2'>
        <div>
          <img
            src={logo}
            alt="barberlogo"
            className='h-24 w-full rounded-2xl p-2 mt-1'
          />
        </div>
        <div className="w-full overflow-hidden">
          <img
            src={banners[index]}
            alt={`banner${index + 1}`}
            className="w-full h-auto transition-opacity duration-700 ease-in-out px-2 rounded-3xl"
          />
        </div>
      </div>

      <div className="px-4 py-6">
        <h1 className="text-lg font-bold mb-4 text-gray-800 ">What do you want to do today?</h1>

        <div className='container mx-auto my-2 grid grid-cols-3 md:grid-cols-8 lg:grid-cols-10 gap-2 border-b pb-4' >
          {
            loadingCategory ? (
              new Array(10).fill(null).map((c, index) => {
                return (
                  <div
                    key={index + 'loadingcategory'}
                    className='bg-white rounded p-4 min-h-36 grid gap-2 shadow animate-pulse'>
                    <div className='bg-blue-100 min-h-20 rounded'></div>
                    <div className='bg-blue-100 h-8 rounded'></div>
                  </div>
                )
              })
            ) : (
              categoryData.map((cat, index) => {
                return (
                  <div
                    key={cat._id + 'displayingcategory'}
                    className='w-full h-full' onClick={() => handleRedirectProductListPage(cat._id, cat.name)}>
                    <div className='bg-white rounded p-2 min-h-40 grid gap-2 shadow hover:shadow-lg cursor-pointer hover:scale-105 transition-all duration-150 ease-in'>
                      <img
                        src={cat.image}
                        alt=""
                        className='w-full h-full object-scale-down'
                      />
                      <p className='text-center text-xs'>{cat.name}</p>
                    </div>
                  </div>
                )
              })
            )
          }
        </div>

        <div className='flex items-center justify-between'>
          <h1 className="text-2xl font-bold mb-4 text-gray-800">Our Specialist</h1>
          <Link to={'/service'} className='text-sm text-gray-500 underline'>View All</Link>
        </div>
      </div>

      <div className="px-4 mb-4 fixed bottom-0 w-full z-50">
        <Footer />
      </div>

    </section>
  )
}

export default Home