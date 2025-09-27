import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Header = ({page}) => {
  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <div className="flex items-center">
          <div className="bg-blue-800 text-white rounded-full w-10 h-10 flex items-center justify-center mr-3">
            {/* <span className="font-bold text-lg">B</span> */}
            <Image width="100" height="100" alt='brains school logo' src="/Brains-Group-of-schools-logo.jpeg" />
          </div>
          <h1 className="text-xl font-bold text-blue-800">BRAINS GROUP OF SCHOOLS</h1>
        </div>
        <nav className="space-x-6 hidden md:flex">
          <Link href="/" className={`${page=== 'home'? 'hidden': ''} text-gray-700 hover:text-blue-800`}>Home</Link>
          <Link href="/about-us" className={`${page=== 'about'? 'text-blue-800 font-semibold': 'text-gray-700 hover:text-blue-800'}`}>About</Link>
          <Link href="/academics" className={`${page=== 'academics'? 'text-blue-800 font-semibold': 'text-gray-700 hover:text-blue-800'}`}>Academics</Link>
          <Link href="/admissions" className={`${page=== 'admissions'? 'text-blue-800 font-semibold': 'text-gray-700 hover:text-blue-800'}`}>Admissions</Link>
          <Link href="/#gallery" className={`${page=== 'gallery'? 'text-blue-800 font-semibold': 'text-gray-700 hover:text-blue-800'}`}>Gallery</Link>
          <Link href="/#contact" className={`${page=== 'contact'? 'text-blue-800 font-semibold': 'text-gray-700 hover:text-blue-800'}`}>Contact</Link>
        </nav>
        <button className="md:hidden text-blue-800">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  )
}

export default Header