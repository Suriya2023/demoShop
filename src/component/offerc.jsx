import React from 'react'

function Offerc() {
return ( <div className="bg-yellow-100 py-12"> <div className="container mx-auto px-4 flex flex-col-reverse md:flex-row items-center gap-8">


            {/* Left Content */}
            <div className="left flex-1 text-center md:text-left">
                <h2 className="text-4xl font-extrabold text-gray-800 mb-2">Exclusive</h2>
                <h2 className="text-4xl font-extrabold text-gray-800 mb-4">Offer for You</h2>
                <p className="text-gray-700 mb-2 text-lg">Best Offer For You</p>
                <p className="text-gray-600 mb-6">Only On Best Sellers Product</p>
                <button className="bg-yellow-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600 transition">
                    Check Now
                </button>
            </div>
            
            {/* Right Image */}
            <div className="right flex-1">
                <img 
                    src="https://png.pngtree.com/png-clipart/20210916/ourlarge/pngtree-exclusive-premium-luxury-label-png-image_3933087.jpg" 
                    alt="Exclusive Offer" 
                    className="w-full rounded-lg shadow-lg"
                />
            </div>
        </div>
    </div>
)


}

export default Offerc
