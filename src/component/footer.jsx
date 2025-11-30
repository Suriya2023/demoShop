import React from 'react'
import { FaShoppingBag, FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

function footer() {
return ( <div className="footer bg-gray-900 text-white py-10"> <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-10">


            {/* Logo */}
            <div 
                onClick={() => { window.location.href = "/" }}
                className="cursor-pointer flex gap-2 items-center"
            >
                <FaShoppingBag size={26} className="text-yellow-400" />
                <h1 className="font-bold text-xl">Sr-Shop</h1>
            </div>

            {/* Links */}
            <ul className="footer-links flex flex-wrap justify-center gap-6 text-gray-300 text-lg">
                <li className="hover:text-yellow-400 cursor-pointer">About</li>
                <li className="hover:text-yellow-400 cursor-pointer">Product</li>
                <li className="hover:text-yellow-400 cursor-pointer">Offers</li>
                <li className="hover:text-yellow-400 cursor-pointer">Company</li>
                <li className="hover:text-yellow-400 cursor-pointer">Contact</li>
            </ul>

            {/* Social Icons */}
            <div className="foter-social-Icon flex gap-4">
                <div className="icon-container bg-gray-800 hover:bg-yellow-400 p-3 rounded-full cursor-pointer transition">
                    <FaFacebookF size={18} />
                </div>
                <div className="icon-container bg-gray-800 hover:bg-yellow-400 p-3 rounded-full cursor-pointer transition">
                    <FaInstagram size={18} />
                </div>
                <div className="icon-container bg-gray-800 hover:bg-yellow-400 p-3 rounded-full cursor-pointer transition">
                    <FaTwitter size={18} />
                </div>
                <div className="icon-container bg-gray-800 hover:bg-yellow-400 p-3 rounded-full cursor-pointer transition">
                    <FaLinkedinIn size={18} />
                </div>
            </div>

        </div>

        {/* Bottom Line */}
        <p className="text-center text-gray-400 text-sm mt-8">
            © 2025 Sr-Shop. All Rights Reserved.
        </p>
    </div>
)


}

export default footer
