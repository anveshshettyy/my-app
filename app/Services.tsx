import React from 'react'
import Carousel from './Carousel'
import Appdev from '../public/Images/AppDev.png'
import WebDev from '../public/Images/WebDev.png'
import GraphicDesign from '../public/Images/GraphicDesign.png'
import Uiux from '../public/Images/UIUX.png'
import AiImage from '../public/Images/AIImages.png'
import CloudImage from '../public/Images/CloudImage.png'
import BlockChain from '../public/Images/BlockChain.png'
import Image from 'next/image'

const Services = () => {
    return (
        <div className='h-screen w-full p-10 flex flex-col items-center justify-center gap-10'>
            <h1 className='text-3xl font-head'>Services We Offer</h1>
            <div className='flex flex-col gap-4'>
                <div className='flex gap-5'>
                    <div className='h-[38vh] relative w-[38vh]  group overflow-hidden bg-[#FAFAFA] rounded-lg border hover:scale-105 transition-all duration-300 border-zinc-200 flex flex-col gap-5 '>
                        <div className='h-[63%] w-full bg-slate-200'>
                            <Image src={AiImage} alt="Agentic AI Solutions" className="h-full w-full object-cover" />
                        </div>
                        <div className='absolute mt-[25vh] p-3 flex flex-col gap-0 h-[38vh] w-full group-hover:mt-0 duration-400 transition-all bg-[#FAFAFA]'>
                            <h1 className='text-md font-head'>Agentic AI Solutions</h1>
                            <p className='text-sm font-med text-zinc-700'>Smart AI-powered tools and agents tailored for automation and efficiency.</p>
                        </div>

                        
                    </div>

                    <div className='h-[38vh] w-[38vh] relative group overflow-hidden  bg-[#FAFAFA] rounded-lg border hover:scale-105 transition-all duration-300 border-zinc-200  flex flex-col gap-5 '>
                        <div className='h-[63%] w-full bg-slate-200'>
                            <Image src={WebDev} alt="Web Development" className="h-full w-full object-cover" />
                        </div>
                        <div className='absolute mt-[25vh]  flex flex-col gap-0 h-[38vh] p-3 w-full group-hover:mt-0 duration-400 transition-all bg-[#FAFAFA]'>
                            <h1 className='text-md font-head'>Web Development</h1>
                            <p className='text-sm font-med text-zinc-700'>Modern, responsive, and scalable websites built to fit your brand.</p>
                        </div>
                    </div>
                    <div className='h-[38vh] w-[38vh] relative group overflow-hidden  bg-[#FAFAFA] rounded-lg border hover:scale-105 transition-all duration-300 border-zinc-200  flex flex-col gap-5 '>
                        <div className='h-[63%] w-full bg-slate-200'>
                            <Image src={CloudImage} alt="Cloud & DevOps" className="h-full w-full object-cover" />
                        </div>
                        <div className='absolute mt-[25vh]  flex flex-col gap-0 h-[38vh] p-3 w-full group-hover:mt-0 duration-400 transition-all bg-[#FAFAFA]'>
                            <h1 className='text-md font-head'>Cloud & DevOps</h1>
                            <p className='text-sm font-med text-zinc-700'>Deployment, scaling, and automation with AWS, Docker, and Kubernetes.</p>
                        </div>
                    </div>

                </div>

                <div className='flex gap-5'>
                    <div className='flex gap-5'>
                        <div className='h-[38vh] w-[38vh] relative group overflow-hidden  bg-[#FAFAFA] rounded-lg border hover:scale-105 transition-all duration-300 border-zinc-200  flex flex-col gap-5 '>
                            <div className='h-[63%] w-full bg-slate-200'>
                                <Image src={BlockChain} alt="Block Chain" className="h-full w-full object-cover" />
                            </div>
                            <div className='absolute mt-[25vh] p-3  flex flex-col gap-0 h-[38vh] w-full group-hover:mt-0 duration-400 transition-all bg-[#FAFAFA]'>
                                <h1 className='text-md font-head'>Blockchain Web3 Development</h1>
                                <p className='text-sm font-med text-zinc-700'>Build decentralized websites and apps powered by blockchain technology.</p>
                            </div>
                        </div>

                        <div className='h-[38vh] w-[38vh] relative group overflow-hidden  bg-[#fffefe] rounded-lg border hover:scale-105 transition-all duration-300 border-zinc-200  flex flex-col gap-5 '>
                            <div className='h-[63%] w-full bg-white'>
                                <Image src={Appdev} alt="App Development" className="h-full w-full object-cover" />
                            </div>
                            <div className='absolute mt-[25vh] p-3 flex flex-col gap-0 h-[38vh] w-full group-hover:mt-0 duration-400 transition-all bg-[#fffefe]'>
                                <h1 className='text-md font-head'>App Development</h1>
                                <p className='text-sm font-med text-zinc-700'>Custom mobile and web apps that deliver seamless user experiences.</p>
                            </div>
                        </div>
                        <div className='h-[38vh] w-[38vh] relative group overflow-hidden  bg-[#FAFAFA] rounded-lg border hover:scale-105 transition-all duration-300 border-zinc-200 p-3 flex flex-col gap-5 '>
                            <div className='h-[63%] w-full bg-slate-200'>
                                <Image src={Uiux} alt="UI/UX Design" className="h-full w-full object-cover" />
                            </div>
                            <div className='absolute mt-[24vh] p-3 flex flex-col gap-0 h-[38vh] w-full group-hover:mt-0 duration-400 transition-all bg-[#FAFAFA]'>
                                <h1 className='text-md font-head'>UI/UX Design</h1>
                                <p className='text-sm font-med text-zinc-700'>Intuitive and engaging interfaces that put users first.</p>
                            </div>
                        </div>


                    </div>
                </div>
            </div>
        </div>
    )
}

export default Services