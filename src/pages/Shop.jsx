import { useState, useEffect } from 'react'
import { client } from '../libs/sanity'
import ProductCard from '../components/ProductCard'

const query = `*[_type =="product"]{
    _id,name,price,description,category,sizes,inStock,featured,
    "slug":slug.current,
    images
}`
export default function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    client
      .fetch(query)
      .then((data) => {
        console.log(data)
        setProducts(data)
        setLoading(false)
      })
      .catch((err) => {
        setError('Error occured')
        setLoading(false)
      })
  }, [])
  if (loading) return <p>Loading....</p>
  if (error) return <p>Something went wrong....</p>
  return (
    <div>
      <h1 className="text-2xl font-bold">Shop</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  )
}
