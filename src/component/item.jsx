import React from 'react';
import { Link } from 'react-router-dom';
function item(props) {
    return (
        <div className="
         group bg-white/90 backdrop-blur-md 
         rounded-2xl shadow-lg border border-gray-200
         w-[220px] p-4 cursor-pointer
         hover:shadow-2xl hover:-translate-y-2
         transition-all duration-300
         flex flex-col items-center
     ">
            <Link to={`/product/${props.id}`}>

                <div className="overflow-hidden rounded-xl w-full"> <img
                    src={props.image}
                    alt={props.name}
                    className="
                     w-full h-[200px] object-cover 
                     rounded-xl 
                     transition-transform duration-300
                     group-hover:scale-110
                 "
                /> </div>


                <p className="text-gray-800 font-semibold text-lg mt-3 text-center">
                    {props.name}
                </p>

                <div className="flex items-center gap-3 mt-2">
                    <span className="text-green-600 font-bold text-lg">
                        {props.new_price}
                    </span>
                    <span className="text-gray-400 line-through text-base">
                        {props.old_price}
                    </span>
                </div>

                <button className="
            mt-4 w-full py-2 
            bg-black text-white 
            rounded-full font-medium
            hover:bg-gray-800 hover:shadow-md
            transition-all duration-300
        ">
                    Add to Cart
                </button>


            </Link>

        </div>
    );

}

export default item;
