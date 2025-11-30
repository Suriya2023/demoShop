import React from 'react'
import new_Col from './data'
import Item from './item'

function NewCol() {
return ( <div className="newcollections py-12 bg-white"> <div className="container mx-auto px-4"> <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">New Collections</h1> <hr className="border-gray-300 mb-8 w-24 mx-auto" />

            <div className="collections grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {new_Col.map((item, i) => (
                    <div key={i} className="group bg-gray-50 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                        <Item 
                            id={item.id}
                            name={item.name}
                            image={item.image}
                            new_price={item.new_price}
                            old_price={item.old_price}
                        />
                        <div className="p-4 text-center">
                            <h3 className="text-lg font-semibold text-gray-800 group-hover:text-yellow-500">{item.name}</h3>
                            <p className="mt-2 text-gray-600 line-through">{item.old_price}$</p>
                            <p className="text-gray-900 font-bold">{item.new_price}$</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
)


}

export default NewCol
