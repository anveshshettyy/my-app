import React from 'react'


const AboutUs = () => {
  return (
    <div className='h-screen w-full flex flex-col items-center justify-center gap-y-5'>
        <h1 className='text-xl font-head tracking-tight'>About us</h1>
        <div className='px-52 text-center font-med text-5xl'>
        <p className="text-gray-800">
            We are a group of <span className="text-[#7279B4]">passionate developers </span> 
            and <span className="text-[#7279B4]">designers</span> dedicated to delivering exceptional 
            digital solutions. Our mission is to <span className="text-[#7279B4]">transform your ideas </span> 
            into engaging, functional and <span className="text-[#7279B4]">scalable</span> websites and applications.
        </p>

        </div>
    </div>
  )
}

export default AboutUs