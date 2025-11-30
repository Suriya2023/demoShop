import React from 'react'

function login() {
return ( <div className="w-full min-h-auto mt-10 flex items-center justify-center  px-4">


  <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
    
    {/* Title */}
    <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
      Sign Up
    </h1>

    {/* Input Fields */}
    <div className="space-y-4 mb-6">
      <input 
        type="text" 
        placeholder="Enter your name"
        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
      />
      <input 
        type="email" 
        placeholder="Enter your email"
        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
      />
      <input 
        type="password" 
        placeholder="Enter your password"
        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
      />
    </div>

    {/* Continue Button */}
    <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
      Continue
    </button>

    {/* Already have account */}
    <p className="text-center text-gray-600 mt-4">
      Already have an account?  
      <span className="text-blue-600 font-semibold cursor-pointer ml-1 hover:underline">
        Login Here
      </span>
    </p>

    {/* Terms */}
    <div className="flex items-center gap-3 mt-6">
      <input type="checkbox" className="w-4 h-4" />
      <p className="text-sm text-gray-600">
        By continuing, I agree to the <span className="font-semibold">Terms of Use</span> & <span className="font-semibold">Privacy Policy</span>.
      </p>
    </div>

  </div>

</div>


)
}

export default login
