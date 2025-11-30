import React, { useContext, useState } from "react";
import RelatedProduct from "./RelatedProduct";
import { ShopContext } from "../ShopContext";

function ProductDisplay({ product }) {
  const [activeImage, setActiveImage] = useState(product.image);
const {addToCart} = useContext(ShopContext)
  const thumbnails = [
    product.image,
    product.image + "&variant1",
    product.image + "&variant2",
    product.image + "&variant3",
  ];

  return (
    <>
      <div className="w-full flex gap-10 p-6 bg-white shadow rounded-lg">

        {/* LEFT SECTION */}
        <div className="w-1/2 flex flex-col items-center">
          <img
            src={activeImage}
            alt="main"
            className="w-[380px] h-[500px] rounded-lg object-cover border"
          />

          <div className="flex gap-4 mt-4">
            {thumbnails.map((img, index) => (
              <img
                key={index}
                src={img}
                onClick={() => setActiveImage(img)}
                className={`w-20 h-24 object-cover cursor-pointer rounded border
                ${activeImage === img ? "border-blue-600" : "border-gray-300"}`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="w-1/2 flex flex-col gap-4">

          <h1 className="text-3xl font-semibold">{product.name}</h1>
          <span className="text-blue-600 font-medium capitalize">
            {product.category}
          </span>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <span className="bg-green-600 text-white px-2 py-1 rounded text-sm">
              4.3 ★
            </span>
            <span className="text-gray-600">12,340 ratings</span>
          </div>

          {/* PRICE */}
          <div className="text-3xl font-bold">
            ₹{product.new_price}
            <span className="text-gray-400 line-through ml-3 text-xl">
              ₹{product.old_price}
            </span>
            <span className="text-green-600 ml-2 text-xl">
              {Math.round((1 - product.new_price / product.old_price) * 100)}% off
            </span>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-4">
            <button onClick={() => {addToCart(product.id)}}  className="bg-yellow-500 hover:bg-yellow-600 text-white px-10 py-3 rounded text-lg shadow">
              ADD TO CART
            </button>

            <button className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-3 rounded text-lg shadow">
              BUY NOW
            </button>
          </div>

          {/* Description */}
          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-2">Description</h2>
            <p className="text-gray-600 leading-relaxed">
              A premium high-quality product. Soft material, long-lasting, and
              comfort-fit. Perfect for daily wear as well as special occasions.
            </p>
          </div>
        </div>

      </div>
      <RelatedProduct   product={product}/>

    </>
  );
}

export default ProductDisplay;
