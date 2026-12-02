import ProductCard from '../components/ProductCard'
import { products } from '../datas/products'

export default function Shop() {
    return(
        <div>
            <h1 className='text-2xl font-bold'>Shop</h1>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {
                    products.map((product)=>(
                        <ProductCard key={product.id} product={product} />
                    ))
                }
            </div>
        </div>
        
    )
}