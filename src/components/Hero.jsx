import React from 'react'
import { FaArrowRight } from "react-icons/fa";

const Hero = () => {
  return (
    <section className='flex py-[235px] px-[156px]'>
        <div className='left-[156px]'>
            <p className='h-[16px] w-[115px] text-[#6B788E]'>RESTAURANT</p>
            <img src="momorestuarant.png" alt="" className='h-[158px] w-[491px]'/>
            <p className='w-[489px] h-[30px]'>More than 20+ varieties of momo available for you</p>
            <button className='bg-[#0C6967] rounded-full py-[20px] px-[40px] flex items-center gap-2 text-white'>Explore Food Menu <FaArrowRight className="text-white" size={18} /></button>
        </div>
        <div>
            <img src="hero.png" alt="momo" className='h-[434px] w-[622px] absolute z-10 right-10'/>
            <img src="circle.png" alt="circle" className='h-[880px] fixed z-5 right-0 top-0'/>
        </div>
    </section>
  )
}

export default Hero
