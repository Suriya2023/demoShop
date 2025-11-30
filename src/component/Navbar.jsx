import React, { useContext, useState } from 'react'
import { FaShoppingBag, FaBars, FaTimes, FaCartPlus } from 'react-icons/fa'
import { Link, useSearchParams } from 'react-router-dom';
import { ShopContext } from '../ShopContext';

function Navbar() {

    const [open, setOpen] = useState(false);

    const [set, setset] = useState('home');
    const {getTotalCartItems} = useContext(ShopContext)
  
    return (
        <div className='container  min-w-screen p-1'>
            <nav className='p-3 shadow-md'>

                <div className='flex justify-between items-center'>

                    <div onClick={() => { window.location.href = "/" }} className="logo cursor-pointer flex gap-2 items-center">
                        <FaShoppingBag size={22} />
                        <h1 className='font-bold text-lg'>Sr-Shop</h1>
                    </div>
                    <button
                        className="text-2xl md:hidden"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <FaTimes /> : <FaBars />}
                    </button>

                    <div className={`
                        absolute md:static 
                         md:bg-transparent
                        left-0 w-full md:w-auto 
                        transition-all duration-300 shadow-md md:shadow-none
                        ${open ? 'top-16' : 'top-[-500px]'}
                    `}>

                        <ul className='flex flex-col md:flex-row gap-4 md:gap-6 p-5 md:p-0'>

                            <li onClick={() => { setset('home') }} >
                                <Link to="/" className='hover:text-black  active:border-b-2 border-transparent hover:border-black transition-all duration-300 text-sm'>

                                    Home
                                </Link>
                                {set === "home" ? <hr /> : <></>}
                            </li>


                            <li onClick={() => { setset('men') }}  ><Link to="/Men" className='border-b-2  active:border-b-2 border-transparent hover:border-black transition-all duration-300 text-sm'>Men </Link>  {set === "men" ? <hr /> : <></>} </li>
                            <li onClick={() => { setset('woman') }} ><Link to="/woman" className='border-b-2  active:border-b-2 border-transparent hover:border-black transition-all duration-300 text-sm'>Woman</Link>  {set === "woman" ? <hr /> : <></>} </li>
                            <li onClick={() => { setset('kids') }} ><Link to="/Kids" className='border-b-2  active:border-b-2 border-transparent hover:border-black transition-all duration-300 text-sm'>Kids </Link>{set === "kid" ? <hr /> : <></>}</li>

                            <div className='flex flex-col gap-3 md:hidden mt-4'>
                                <button className='border-black border-2  text-black rounded-xl px-4 m-auto py-2 text-sm'>Login</button>
                                <button className='border-black text-black rounded-xl px-4 py-2 align-middle flex m-auto text-sm'><FaCartPlus />
                                    <div className=" absolute  -top-2 -right-2  w-[22px]  h-[22px]  flex justify-center   items-center  rounded-full    bg-red-500   text-white  text-[12px] ">
                                           {getTotalCartItems()}
                                    </div></button>

                            </div>

                        </ul>
                    </div>

                    <div className='hidden md:flex gap-4'>
                        <Link to="/Login">   <button className='border-black border-2 text-black rounded-xl px-4 py-2 text-sm'>Login</button></Link>
                        <Link to="Cart">
                            <button className="relative border-black border-2 text-black rounded-xl px-4 py-2 text-sm">
                                <FaCartPlus />

                                <div className=" absolute  -top-2 -right-2  w-[22px]  h-[22px]  flex justify-center   items-center  rounded-full    bg-red-500   text-white  text-[12px] ">
                                        {getTotalCartItems()}
                                </div>
                            </button>
                        </Link>

                    </div>

                </div>
            </nav>
        </div>
    )
}

export default Navbar
