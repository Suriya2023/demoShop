import React from 'react'
import product from './product'
function Bradcrum(props) {
    const {productData} = props
return ( <div className="flex items-center flex-wrap gap-2 text-gray-600 text-lg font-medium py-4 px-3">


        <span className="hover:text-black cursor-pointer">Home</span>
        <img 
            src="https://cdn-icons-png.flaticon.com/512/271/271228.png"
            alt="arrow"
            className="w-4 opacity-70"
        />

        <span className="hover:text-black cursor-pointer">Shop</span>
        <img 
            src="https://cdn-icons-png.flaticon.com/512/271/271228.png"
            alt="arrow"
            className="w-4 opacity-70"
        />

        <span className="hover:text-black cursor-pointer">
            {productData.category}
        </span>
        <img 
            src="https://cdn-icons-png.flaticon.com/512/271/271228.png"
            alt="arrow"
            className="w-4 opacity-70"
        />

        <span className="text-black font-semibold">
            {productData.name}
        </span>
    </div>
)


}

export default Bradcrum
