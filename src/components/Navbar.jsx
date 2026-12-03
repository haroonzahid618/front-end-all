
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {

    return (
        <div className='shadow-bg-white'>

            <nav className='flex items-center justify-between max-w-7xl mx-auto px-20 py-3.5
            text-slate-800 transition-all bg-gray-100'>

                <Link to='/'>
                    <img
                        src="/logo.svg"
                        alt="logo"
                        className='h-11 w-auto'
                    />
                </Link>

                <div className='flex items-center text-sm gap-4'>

                    <p className='max-sm:hidden'>
                        Hi, User
                    </p>

                    <button className='bg-white hover:bg-slate-50 border border-gray-300
                    px-7 py-1.5 rounded-full transition-all'>
                        Logout
                    </button>

                </div>

            </nav>

        </div>
    )
}

export default Navbar
