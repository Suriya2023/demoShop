import React, { useContext } from 'react'
import data_product from './data'
import { Link, useParams } from 'react-router-dom'
import Item from './item'
function RelatedProduct(props) {

    return (
        <div>
            <h1>Related Product</h1>

            <div className="product_item grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                {data_product.map((item, i) => (
                    <Link to="/product/:productId">
                        <Item
                            key={i}
                            id={item.id}
                            name={item.name}
                            image={item.image}
                            new_price={item.new_price}
                            old_price={item.old_price}
                        />
                    </Link>

                ))}
            </div>
        </div>

    )
}

export default RelatedProduct
