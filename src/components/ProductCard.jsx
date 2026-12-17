import { Link } from 'react-router'
import { formatPrice } from '../libs/formatPrice'
import { urlFor } from '../libs/sanity'

export default function ProductCard({ product }) {
  const image = product.images?.[0]

  return (
    <article className="overflow-hidden rounded-lg border border-stone-200 bg-white">
      <Link to={`/product/${product.slug}`}>
        <div className="relative">
          {image ? (
            <img
              src={urlFor(image).width(400).height(500).url()}
              alt={product.name}
              className="aspect-[4/5] w-full object-cover"
            />
          ) : (
            <div className="aspect-[4/5] w-full bg-stone-200" />
          )}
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
        </div>
      </Link>
    </article>
  )
}
