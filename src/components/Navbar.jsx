import React from 'react'
import logo from '../assets/logo.png'
import { FaUser } from "react-icons/fa";

const navData = [
  {
    id: 1,
    name:"Home",
    link: "#"
  },
  {
    id: 2,
    name:"About",
    link: "#"
  },
  {
    id: 3,
    name:"Sevices",
    link: "#"
  },
  {
    id: 4,
    name:"Category",
    link: "#"
  },
  {
    id: 5,
    name:"Contact",
    link: "#"
  }
]

const Navbar = () => {
  return (
    <>
      <div>
        <div className='max-w-7xl px-2.5 md:px-5 py-5 m-auto'>
          <div className='flex justify-between'>
              {/* Logo */}
              <div className='flex justify-self-start'>
                  <img className='w-[100px] h-[100px] invert' src={logo} alt=''/>
              </div>
              {/* Navbar */}
              <div className='flex justify-between items-center'>
                <ul className='flex justify-between items-center gap-8 uppercase text-xl font-semibold font-[Poppins] text-white tracking-normal'>
                  {navData.map((item, index)=>(
                    <li key={index}>
                      <a href={item.id}>{item.name}</a>
                    </li>
                  ))}
                </ul>
                {/* User Icon */}
                <div className='flex items-center ml-12'>
                  <button className='cursor-pointer'>
                    <FaUser className='size-5 text-white' />
                  </button>
                </div>
              </div>
          </div>
        </div>    
      </div>
    </>
  )
}

export default Navbar