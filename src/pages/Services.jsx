import { useSelector } from 'react-redux';
import CategoryProductDisplay from '../components/CategoryProductDisplay';

const Services = () => {
  const categoryData = useSelector(state => state.service.allCategory)
  return (
    <section>
      {
        categoryData.map((c, index) => {
          if (!c?.name) return null; // skip if name is missing
          return (
            <CategoryProductDisplay key={c._id + 'categoryproductdisplay'} id={c._id} name={c.name} />
          );
        })
      }
    </section>
  )
}

export default Services