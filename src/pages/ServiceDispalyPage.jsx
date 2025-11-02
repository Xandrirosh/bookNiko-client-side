import { useParams } from 'react-router-dom'
import SummaryApi from '../common/SummaryApi'
import Axios from '../utils/Axios'
import { useEffect, useState } from 'react'
import AxiosToastError from '../utils/AxiosToastError'
import DisplayPriceKSH from '../utils/DisplayPriceKSH.js'
import priceWithDiscount from '../utils/priceWithDiscount.js'


const ServiceDispalyPage = () => {
    const params = useParams()
    const { serviceId } = useParams();
    const [data, setData] = useState({
        name: '',
        image: []
    })

    const [loading, setLoading] = useState(false)
    const [image, setImage] = useState(0)


    const fetchServiceDetails = async () => {
        try {
            const response = await Axios({
                ...SummaryApi.getServiceDetails(serviceId),
                data: {
                    serviceId: serviceId
                }
            })
            const { data: responseData } = response
            if (responseData.success) {
                setData(responseData.data)
            }
        } catch (error) {
            AxiosToastError(error)
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchServiceDetails()
    }, [params])

    return (
        <section className='container mx-auto p-2 grid lg:grid-cols-2'>
            <div className=''>
                <div className='bg-white w-full h-full rounded min-h-56 max-h-56 lg:min-h-[65vh] lg:max-h-[65vh] '>
                    <img
                        src={data.image[image]}
                        alt="image"
                        className='w-full h-full object-scale-down'
                    />
                </div>
                <div className='flex justify-center items-center gap-3 my-2'>
                    {
                        data.image.map((img, index) => {
                            return (
                                <div
                                    key={img + index + 'point'}
                                    className={`w-3 h-3 lg:w-5 lg:h-5 rounded-full ${index === image ? 'bg-black' : 'bg-slate-200'
                                        }`}
                                />
                            )
                        })
                    }
                </div>
                <div className="grid relative">
                    <div className="flex justify-start md:justify-center items-center gap-3 overflow-x-auto px-2 md:px-0 scrollbar-none">
                        {data.image.map((img, index) => (
                            <div
                                key={img + index}
                                className="w-16 h-16 md:w-20 md:h-20 min-w-16 min-h-16 md:min-w-20 md:min-h-20 cursor-pointer shadow-md rounded overflow-hidden transition-transform hover:scale-105"
                                onClick={() => setImage(index)}
                            >
                                <img
                                    src={img}
                                    alt={`Thumbnail ${index + 1}`}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>

            </div>
            <div className='p-4 lg:pl-7 text-base lg:text-lg'>
                <h2 className='font-semibold lg:text-3xl text-md'>{data.name}</h2>
                <div>
                    <p className='font-semibold'>Price</p>
                    <div className='flex items-center gap-2'>
                        <div className='border border-green-600 px-3 py-1 rounded bg-green-50 w-fit' >
                            <p className='font-semibold text-xs lg:text-xl text-green-700'>{DisplayPriceKSH(data.price)}</p>
                        </div>
                    </div>
                </div>
                <div className=''>
                    <div className='flex gap-2 items-center'>
                        <p className='font-semibold'>Unit:</p>
                        <p className='text-sm'>{data.stock} pieces</p>
                    </div>
                    <div>
                        <p className='font-semibold'>Description</p>
                        <p className='text-sm'>{data.description}</p>
                    </div>
                    {
                        data?.more_details &&
                        Object.keys(data.more_details).map((element, index) => (
                            <div key={element}>
                                <p className='font-semibold'>{element}</p>
                                <p className='text-sm'>{data.more_details[element]}</p>
                            </div>
                        ))
                    }

                </div>
            </div>
        </section>
    )
}

export default ServiceDispalyPage