import React from 'react'

const Navbar = () => {
  return (
    <div className='h-[7vh] flex items-center px-5 justify-between font-med sticky top-0 z-50'>
        <div className=''>
            <h1>CompanyName</h1>
        </div>
        <div className='flex gap-20'>
            <a className='hover:underline' href="#">About Us</a>
            <a className='hover:underline' href="#">Services</a>
            <a className='hover:underline' href="#">Contact</a>
            <a className='hover:underline' href="#">Team</a>
        </div>
    </div>
  )
}

export default Navbar