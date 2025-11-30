import React from 'react'
import Item from './item'
import data_product from './data'

function Popular() {
return ( <div className="populer_Item py-8 bg-gray-50"> <div className="container mx-auto px-4"> <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">POPULAR IN WOMEN</h1> <hr className="border-gray-300 mb-8" />


            <div className="product_item grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {data_product.map((item, i) => (
                    <Item 
                        key={i} 
                        id={item.id} 
                        name={item.name} 
                        image={item.image} 
                        new_price={item.new_price} 
                        old_price={item.old_price} 
                    />
                ))}
            </div>
        </div>
    </div>
)

}

export default Popular
