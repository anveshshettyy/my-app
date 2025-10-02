'use client';

import type { ReactNode } from 'react';
import InfiniteScroll from './InfiniteScroll';

const items: { content: ReactNode }[] = [
  { 
    content: (
      <div className="rounded-md h-[20vh] p-4 bg-white shadow-md border border-gray-200">
        <div className='flex flex-col gap-2'>
          <p className="text-gray-700 text-sm leading-relaxed">"Amazing service! The team delivered beyond our expectations."</p>
          <p className="mt-2 font-semibold text-gray-800 text-sm">- John Doe, CEO</p>
        </div>
        <div className='h-[50px] w-[50px] bg-yellow-300 rounded-full'></div>
      </div>
    )
  },
  { 
    content: (
      <div className="rounded-md h-[20vh] p-4 bg-white shadow-md border border-gray-200">
        <p className="text-gray-700 text-sm leading-relaxed">"Professional, efficient, and innovative. Highly recommended!"</p>
        <p className="mt-2 font-semibold text-gray-800 text-sm">- Sarah Smith, CTO</p>
      </div>
    )
  },
  { 
    content: (
      <div className="rounded-md h-[20vh] p-4 bg-white shadow-md border border-gray-200">
        <p className="text-gray-700 text-sm leading-relaxed">"Professional, efficient, and innovative. Highly recommended!"</p>
        <p className="mt-2 font-semibold text-gray-800 text-sm">- Sarah Smith, CTO</p>
      </div>
    )
  },
  { 
    content: (
      <div className="rounded-md h-[20vh] p-4 bg-white shadow-md border border-gray-200">
        <p className="text-gray-700 text-sm leading-relaxed">"Professional, efficient, and innovative. Highly recommended!"</p>
        <p className="mt-2 font-semibold text-gray-800 text-sm">- Sarah Smith, CTO</p>
      </div>
    )
  },
  { 
    content: (
      <div className="rounded-md h-[20vh] p-4 bg-white shadow-md border border-gray-200">
        <p className="text-gray-700 text-sm leading-relaxed">"Professional, efficient, and innovative. Highly recommended!"</p>
        <p className="mt-2 font-semibold text-gray-800 text-sm">- Sarah Smith, CTO</p>
      </div>
    )
  },
  { 
    content: (
      <div className="rounded-md h-[20vh] p-4 bg-white shadow-md border border-gray-200">
        <p className="text-gray-700 text-sm leading-relaxed">"They transformed our vision into reality with exceptional quality."</p>
        <p className="mt-2 font-semibold text-gray-800 text-sm">- Mike Johnson, Founder</p>
      </div>
    )
  },
  { 
    content: (
      <div className="rounded-md h-[20vh] p-4 bg-white shadow-md border border-gray-200">
        <p className="text-gray-700 text-sm leading-relaxed">"Outstanding work! The project was delivered on time."</p>
        <p className="mt-2 font-semibold text-gray-800 text-sm">- Emily Davis, PM</p>
      </div>
    )
  },
];

export default function TestimonialsSection() {
  return (
    <section className="h-screen mt-20 overflow-hidden grid grid-cols-1 md:grid-cols-[40%_60%] gap-8 items-start px-6 md:px-12 py-12">
      {/* Left column */}
      <div className="max-w-[680px] h-full flex flex-col justify-between">
        <div className='flex flex-col gap-5'>
          <h2 className="m-0 text-4xl md:text-5xl font-head leading-tight">Testimonials</h2>
          <p className="mt-3 text-gray-600 font-med md:text-lg">
            Real words from founders and product leaders we’ve partnered with.
            We focus on quality, timelines, and a collaborative process—so the results speak for themselves.
          </p>
        </div>
        <div>
          <h1>blablabalabalablaa</h1>
        </div>
      </div>

      {/* Right column */}
      <div className="h-full flex items-start justify-start">
        <div className="h-full w-full max-w-[60rem]">
          <InfiniteScroll
            items={items}
            isTilted={true}
            tiltDirection="left"
            autoplay={true}
            autoplaySpeed={0.55}   // ⬅️ faster scroll
            autoplayDirection="down"
            pauseOnHover={true}
            width="100%"
            maxHeight="100%"
            itemMinHeight={100}    // ⬅️ smaller cards
            negativeMargin="-1rem" // ⬅️ reduces gap
          />
        </div>
      </div>
    </section>
  );
}



// import React from 'react'
// import FlyingPosters from './FlyingPosters'

// const items = [
//   'https://picsum.photos/500/500?grayscale', 
//   'https://picsum.photos/600/600?grayscale', 
//   'https://picsum.photos/400/400?grayscale'
// ];

// const Testimonials = () => {
//   return (
//     <div style={{ height: '600px', position: 'relative' }}>
//       <FlyingPosters items={items}/>
//     </div>
//   )
// }

// export default Testimonials