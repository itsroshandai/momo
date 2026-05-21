import React from 'react'
import { NavLink } from 'react-router'
import { FaTiktok,FaFacebook,FaInstagram } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className='py-4 px-[156px] flex items-center gap-[24px] shadow-2xl fixed w-full bg-white z-50'>
        <div className='flex item-center py-4 gap-2 w-[168px]'>
            <img src="logo.png" alt="logo" className='h-8 w-8' />
            <h2 className='text-[#0C6967] font-bold text-[25px]'>momos</h2>
        </div>
        <div className='flex  py-2 px-[12px]gap-[8px] w-[552px]'>
            <NavLink to="about" className="text-[#6B788E] hover:text-[#0C6967] py-2 px-[12px]">About Us</NavLink>
            <NavLink to="menu" className="text-[#6B788E] hover:text-[#0C6967] py-2 px-[12px]">Our Menu</NavLink>
            <NavLink to="service" className="text-[#6B788E] hover:text-[#0C6967] py-2 px-[12px]">Our Services</NavLink>
            <NavLink to="allergyadvice" className="text-[#6B788E] hover:text-[#0C6967] py-2 px-[12px]">Allergy Advice</NavLink>
        </div>
        <div className='flex items-center gap-[32px] w-[360px]'>
            <FaFacebook className='bg-[#A6AEBB] rounded-full w-[32px] h-[32px]'/>
            <FaTiktok className='bg-[#A6AEBB] rounded-full w-[32px] h-[32px]'/>
            <FaInstagram className='bg-[#A6AEBB] rounded-full w-[32px] h-[32px]'/>
            <button className='text-[#FFFFFF] bg-[#D95103] py-[12px] px-[22px] rounded-full'>Contact Us</button>
        </div>
    </header>
  )
}

export default Navbar
