// import React from 'react';
// import heroImage from '../public/Images/pexels-googledeepmind-17483869.jpg';
// import { FaArrowRight } from 'react-icons/fa';

// const HeroSection = () => {
//   return (
//     <div
//       className="relative h-[90vh] w-full rounded-md overflow-hidden"
//       style={{
//         backgroundImage: `url(${heroImage.src})`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundRepeat: 'no-repeat',
//       }}
//     >
//       <div className='h-[45%] w-full px-10 py-16 '>
//         <h1 className='text-[10vh] font-head text-white leading-16 '>Building Ideas. <br /> Delivering Quality.</h1>
//       </div>

//       <div className='h-[55%] w-full flex justify-end items-end'>
//         <div className='h-full bg-white w-[100vh] rounded-t-lg rounded-r-none flex items-end justify-end'>
//           <div className='h-[97%] w-[98%] bg-gradient-to-r from-[#7279B4] to-[#579CC7] rounded-xl p-5 flex flex-col justify-between'>
//             <p className='text-white text-2xl font-med'>We are a small but skilled freelancing team creating high-quality websites, apps, and digital solutions.</p>
//             <div
//               className="h-[9vh] w-[35vh]  mt-[5vh]  rounded-full relative flex items-center justify-start group ">
//               <div className="h-full w-[70%]  bg-white  rounded-full group-hover:w-[100%] duration-500">
//                 <button className="  h-full w-full flex items-center " type="submit">
//                   <h1 className="text-[3.5vh] font-med  text-[#7279B4] cursor-pointer ml-[25px] ">Contact us</h1>
//                 </button>
//               </div>
//               <div
//                 className="h-[9vh] w-[9vh] group-hover:h-[7.5vh] group-hover:w-[7.5vh] 
//              bg-white border-2 border-[#0A5197] flex items-center justify-center rounded-full 
//              absolute right-2 -rotate-45 group-hover:rotate-[315deg] duration-500"
//               >
//                 <FaArrowRight className="h-[50%] w-[50%] text-[#7279B4]" />
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>

//     </div>
//   );
// };

// export default HeroSection;


import React from 'react'

const HeroSection = () => {
  return (
    <div className='h-screen w-full relative'>
        <Navbar />
        <div className='h-screen w-full absolute top-0 left-0 z-0'>
          <Iridescence
            color={[1, 1, 1]}
            mouseReact={false}
            amplitude={0.1}
            speed={1.0}
          />
      </div>
      

      <div className='h-[45%] w-full px-10 py-16 '>
        <h1 className='text-[10vh] font-head text-black leading-16 '>Building Ideas. <br /> Delivering Quality.</h1>
      </div>
    </div>
  )
}

import Iridescence from './Iridescence';
import { div } from 'motion/react-client';
import Navbar from './Navbar';



export default HeroSection