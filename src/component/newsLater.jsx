import React from 'react'

function newsLater() {
  return (
    <div className="py-12"> <div className="container mx-auto px-4 text-center"> <h2 className="text-3xl font-bold text-gray-800 mb-2">Get Exclusive Offers in Your Email</h2> <p className="text-gray-600 mb-6">Subscribe to our Newsletter and stay updated</p>


      <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
        <input
          type="email"
          placeholder="Your Email ID"
          className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 w-full sm:w-80"
        />
        <button className="bg-yellow-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600 transition w-full sm:w-auto">
          Subscribe
        </button>
      </div>
    </div>
    </div>


  )
}

export default newsLater
