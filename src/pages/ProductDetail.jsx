import { useParams, Link } from 'react-router'
import { products } from '../datas/products'
import { formatPrice } from '../libs/formatPrice'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id))
  if (!product) {
    return (
      <div>
        <p>Product Not Found!</p>
        <Link to="/Shop">Back to Shop </Link>
      </div>
    )
  }
  return (
    <div>
      <article>
        <img src={product.images[0]} alt={product.name} />
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <p>Rs.{formatPrice(product.price)}</p>
        {product.inStock ? <p>In Stock</p> : <p>Out of Stock</p>}
        {product.sizes.map((size) => {
          return (
            <span
              key={size}
              className="mr-2 mb-2 inline-block bg-red-200 px-2 py-1 text-xs font-bold text-black"
            >
              {size}
            </span>
          )
        })}
      </article>
    </div>
  )
}
