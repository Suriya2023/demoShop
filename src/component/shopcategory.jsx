import React, { useContext } from 'react'
import Item from './item'
import { ShopContext } from '../ShopContext'

function shopcategory (props) {
const { allProduct } = useContext(ShopContext)

return ( <div className="shopCategory">


  {/* Banner */}
  <img 
    src={props.banner} 
    alt="Category Banner" 
    className="w-full h-64 object-cover rounded-lg mb-6"
  />

  {/* Top Bar */}
  <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center mb-8">
    
    <p className="text-gray-700 text-lg">
      <span className="font-semibold">Showing 1–12</span> Out of 36 Products
    </p>

    <div className="flex items-center gap-3 bg-gray-100 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-200">
      <span className="text-gray-700 font-medium">Sort By</span>
      <img 
        src="https://th.bing.com/th/id/OIP.q_dm7GUUFOqM0AUVik-0GQHaHa?rs=1&pid=ImgDetMain" 
        alt="Sort Icon" 
        className="w-5 h-5"
      />
    </div>
  </div>

  {/* Products Grid */}
  <div className="container mx-auto px-4">
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">

      {allProduct.map((item, i) =>
        props.category === item.category && (
          <Item
            key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        )
      )}

    </div>
  </div>

</div>

)
}

export default shopcategory
