import { formatPrice } from '../libs/formatPrice'
import { Link } from 'react-router'

export default function ProductCard({ product }) {
  return (
    <Link to ={`/product/${product.id}`}>
    <article className="overflow-hidden rounded-lg border border-stone-200 bg-white">
      <div className="relative">
        <img
          src={product.images[0]}
          alt={product.name}
          className="aspect-[4/5] w-full object-cover"
        />
        {!product.inStock && (
          <span className="absolute top-2 left-2 rounded bg-stone-900 px-2 py-1 text-xs font-medium text-white">
            Sold out
          </span>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-sm font-medium">{product.name}</h3>
        <p className="mt-1 text-sm text-stone-600">
          Rs. {formatPrice(product.price)}
        </p>
        <p className="mt-1 line-clamp-2 text-xs text-stone-500">
          {product.description}
        </p>
        <p>
          {product.sizes.map((size)=>{
            return(
              <span key={size} className="inline-block bg-red-100 text-stone-800 text-xs font-bold mr-2 mb-2 px-2 py-1">
                {size}
              </span>
            )
          })}
        </p>
      </div>
    </article>
    </Link>
  )
}
