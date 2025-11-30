import React from "react";
import { FaArrowRight, FaHandPointRight } from "react-icons/fa";

function Hero() {
return (
<div
className="
relative w-full h-[100vh]
bg-cover bg-center bg-no-repeat
flex items-center justify-center
"
style={{
backgroundImage:
"url('https://cdn.vectorstock.com/i/500p/57/56/template-banner-for-online-store-with-shopping-vector-42935756.jpg')",
objectFit:"cover"
}}
>

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40"></div>

        {/* CONTENT */}
        <div className="relative z-10 text-center text-white max-w-[700px] px-4">
            
            <h1 className="text-5xl font-bold animate-fadeDown">
                Best Deals! Best Price
            </h1>

            <div className="flex justify-center items-center gap-3 mt-4 text-2xl animate-fadeUp">
                <p>New</p>
                <FaHandPointRight className="text-yellow-400" />
            </div>

            <p className="text-3xl font-semibold mt-3 animate-fadeIn">
                Collections For Everyone
            </p>

            <button
                className="
                    mt-8 bg-white text-black 
                    px-8 py-3 rounded-full 
                    text-lg font-semibold
                    flex items-center gap-3 mx-auto
                    hover:bg-gray-200 transition-all duration-300
                    animate-fadeUp
                "
            >
                Latest Collection <FaArrowRight />
            </button>
        </div>

        {/* ANIMATIONS */}
        <style>
            {`
            .animate-fadeDown {
                animation: fadeDown 1s ease-out;
            }
            .animate-fadeUp {
                animation: fadeUp 1.3s ease-out;
            }
            .animate-fadeIn {
                animation: fadeIn 1.6s ease-out;
            }

            @keyframes fadeDown {
                0% { transform: translateY(-40px); opacity: 0; }
                100% { transform: translateY(0); opacity: 1; }
            }

            @keyframes fadeUp {
                0% { transform: translateY(40px); opacity: 0; }
                100% { transform: translateY(0); opacity: 1; }
            }

            @keyframes fadeIn {
                0% { opacity: 0; }
                100% { opacity: 1; }
            }
            `}
        </style>

    </div>
);


}

export default Hero;
