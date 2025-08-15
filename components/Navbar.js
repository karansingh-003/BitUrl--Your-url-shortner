import React from 'react'
import Link from 'next/link'

const Navbar = () => {
    return (
        <nav className='h-16 bg-amber-900 flex justify-between px-3 items-center text-white'>
            <div className='logo font-extrabold text-3xl'>
                <Link href="/"><li>BitUrl</li></Link>
            </div>
            <ul className='flex justify-center gap-4 items-center'>
                {/* <Link href="/"> <li>Home</li></Link> */}

                <li className='flex gap-3'>
                    <Link href="/shorten" className="bg-amber-700 rounded-lg shadow-lg p-3 py-1 font-bold">
                        Try Now
                    </Link>

                    <Link href="/github"> <button className='bg-amber-700 rounded-lg shadow-lg p-3 py-1 font-bold
                    '>Git Hub</button></Link>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar
