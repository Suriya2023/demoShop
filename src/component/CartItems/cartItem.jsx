import React, { useContext } from "react";
import { ShopContext } from "../../ShopContext";
import { FaTimes } from "react-icons/fa";

function cartItem() {
    const { getTotalCartAmount, allProduct, cartItem, RemoveToCart } =
        useContext(ShopContext);

    return (<div className="min-h-screen bg-gray-100 py-10 px-4">


        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

            {/* LEFT SIDE – CART PRODUCTS */}
            <div className="md:col-span-2 space-y-4">

                <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

                {allProduct.map((e) => {
                    if (cartItem[e.id] > 0) {
                        return (
                            <div
                                key={e.id}
                                className="bg-white p-4 rounded-xl shadow-sm border hover:shadow-md transition flex items-center justify-between"
                            >
                                {/* LEFT SECTION */}
                                <div className="flex items-center gap-4">
                                    <img
                                        src={e.image}
                                        alt=""
                                        className="w-24 h-28 object-contain rounded-md"
                                    />

                                    <div>
                                        <h2 className="text-lg font-semibold">{e.name}</h2>
                                        <p className="text-green-600 font-bold">
                                            ₹{e.new_price}
                                        </p>

                                        <div className="mt-2">
                                            <span className="px-4 py-1 bg-gray-200 rounded-lg font-bold">
                                                Qty: {cartItem[e.id]}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* RIGHT SECTION */}
                                <div className="flex flex-col items-end">
                                    <p className="text-lg font-bold text-blue-600">
                                        ₹{e.new_price * cartItem[e.id]}
                                    </p>

                                    <button
                                        onClick={() => RemoveToCart(e.id)}
                                        className="mt-3 text-red-500 hover:text-red-700 text-xl"
                                    >
                                        <FaTimes />
                                    </button>
                                </div>
                            </div>
                        );
                    }
                    return null;
                })}
            </div>

            {/* RIGHT SIDE – SUMMARY & PROMO CODE */}
            <div className="bg-white p-6 rounded-xl shadow-md h-fit">

                <h2 className="text-xl font-bold mb-4">Cart Summary</h2>

                <div className="space-y-3">
                    <div className="flex justify-between">
                        <p className="font-medium">Subtotal</p>
                        <p className="font-semibold">₹{getTotalCartAmount()}</p>
                    </div>

                    <div className="flex justify-between">
                        <p className="font-medium">Shipping</p>
                        <p className="font-semibold text-green-600">Free</p>
                    </div>

                    <hr />

                    <div className="flex justify-between text-lg font-bold">
                        <p>Total</p>
                        <p>₹{getTotalCartAmount()}</p>
                    </div>
                </div>

                <button className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-lg font-semibold transition">
                    Proceed to Checkout
                </button>

                {/* PROMO BOX */}
                <div className="mt-6">
                    <p className="text-gray-600 mb-2">
                        Have a promo code? Enter it below.
                    </p>

                    <div className="flex bg-gray-200 rounded-lg overflow-hidden">
                        <input
                            type="text"
                            placeholder="Promo code"
                            className="flex-grow px-3 py-2 bg-transparent outline-none"
                        />
                        <button className="bg-black text-white px-5 py-2 font-semibold">
                            Apply
                        </button>
                    </div>
                </div>

            </div>

        </div>

    </div>


    );
}

export default cartItem;
