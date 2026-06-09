import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function NavBar () {
    const location = useLocation()
    return (
        <>
            <nav className="sticky top-0 z-50 bg-white/75 backdrop-blur-sm border-b border-gray-200 shadow-sm w-full">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="hidden max-[615px]:block py-4">
                        <div className="pb-3 flex justify-center">
                            <Link to="/" className="text-xl font-semibold text-blue-700">
                                E<span className="text-yellow-600">i</span>
                            </Link>
                        </div>
                        <div className="flex justify-center flex-wrap gap-4 text-gray-600 pb-4">
                            <Link to="/" className={`transition-colors duration-300 hover:text-yellow-600`} >Home</Link>
                            <Link to="/boutique" className={`transition-colors duration-300 hover:text-yellow-600`} >Boutique</Link>
                            <Link to="/checkout" className={`transition-colors duration-300 hover:text-yellow-600`} >Cart</Link>
                        </div>
                        <div className="flex justify-center gap-4">
                            <Link to="/auth" className="text-sm font-medium text-gray-700 hover:text-yellow-600 px-4 py-2 rounded-lg transition duration-200">LogIn</Link>
                            <Link to="/auth" className="text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg shadow-sm hover:shadow transition duration-200">SignUp</Link>
                        </div>
                    </div>

                    <div className="hidden min-[616px]:flex h-16 items-center justify-between">
                        <div>
                            <Link to="/" className="text-xl font-semibold">
                                eCommerce - <span className="text-blue-700">E</span><span className="text-yellow-600">i</span>
                            </Link>
                        </div>
                        <div className="flex gap-7 text-gray-600">
                            <Link to="/" id="home" className={`transition-colors duration-300 hover:text-yellow-600 ${location.pathname === "/" ? "text-yellow-600" :""} `} >Home</Link>
                            <Link to="/boutique" id="shop" className={`transition-colors duration-300 hover:text-yellow-600 ${location.pathname === "/boutique" ? "text-yellow-600" :""} `} >shop</Link>
                            <Link to="/checkout" id="cart" className={`transition-colors duration-300 hover:text-yellow-600 ${location.pathname === "/checkout" ? "text-yellow-600" :""}`} >Cart</Link>
                        </div>
                        <div className="flex gap-4">
                            <Link to="/auth" className="text-sm font-medium text-gray-700 hover:text-yellow-600 px-4 py-2 rounded-lg transition duration-200">LogIn</Link>
                            <Link to="/auth" className="text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg shadow-sm hover:shadow transition duration-200">SignUp</Link>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}