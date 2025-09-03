import React from 'react'
import { useDarkMode } from '../components/DarkModeContext'
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaBuilding, FaMobile, FaFax, FaArrowUp, FaMoon, FaSun } from 'react-icons/fa'
import { Link } from 'react-scroll'
import { IoMdMail } from 'react-icons/io'
import prop5 from '../assets/images/prop5.webp'
import prop6 from '../assets/images/prop6.webp'


const Footer = () => {

  const { darkMode, toggleDarkMode } = useDarkMode();

  return (
    <>
      <footer className={`${darkMode ? 'dark bg-black' : 'light bg-gray-800'}  w-full m-auto lg:px-20 px-10  py-20 grid lg:grid-cols-3 grid-cols-1 justify-center items-start lg:gap-20  gap-10`}>

        <div className='flex flex-col justify-center items-start gap-5'>
          <h1 className='text-white text-2xl font-semibold'> About Us</h1>
          <p className='text-slate-200 text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem tempore aliquid tenetur, vero odit ipsum quaerat dolorem, architecto quidem laboriosam ullam quo nulla labore nostrum doloribus, ut itaque quasi incidunt?</p>
          <div id='social-icons' className='flex justify-start items-start gap-4 mt-4'>
            <div className='p-3 rounded-xl bg-white hover:bg-blue-600 hover:text-white cursor-pointer transform hover:scale-110 transition-transform duration-300'>
              <FaFacebookF className='size-5' />
            </div>

            <div className='p-3 rounded-xl bg-white hover:bg-pink-600 hover:text-white cursor-pointer transform hover:scale-110 transition-transform duration-300'>
              <FaInstagram className='size-5' />
            </div>

            <div className='p-3 rounded-xl bg-white hover:bg-blue-600 hover:text-white cursor-pointer transform hover:scale-110 transition-transform duration-300'>
              <FaTwitter className='size-5' />
            </div>

            <div className='p-3 rounded-xl bg-white hover:bg-red-600 hover:text-white cursor-pointer transform hover:scale-110 transition-transform duration-300'>
              <FaYoutube className='size-5' />
            </div>
          </div>
          <h1 className='text-white mt-8'>Copyright Real Estate, All Right Reserved</h1>
        </div>

        <div className='flex flex-col justify-center items-start gap-5'>
          <h1 className='text-white text-2xl font-semibold'>Contact Us</h1>

          <div className='flex justify-center items gap-3'>
            <FaBuilding className='text-white size-5' />
            <p className='text-slate-200'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias, deleniti!</p>
          </div>

          <div className='flex justify-center items gap-3'>
            <FaMobile className='text-white size-5' />
            <p className='text-slate-200'>+984 2902 0293</p>
          </div>

          <div className='flex justify-center items gap-3'>
            <FaFax className='text-white size-5' />
            <p className='text-slate-200'>+743 9836 1356</p>
          </div>

          <div className='flex justify-center items gap-3'>
            <IoMdMail className='text-white size-5' />
            <p className='text-slate-200'>Fuzail@gmail.com</p>
          </div>
        </div>

        <div className='flex flex-col justify-center items-start gap-5'>
          <h1 className='text-white text-2xl font-semibold'>Latest Properties</h1>
          <div className='flex justify-center items-center gap-4 '>
            <img src={prop5} alt="prop5" className='w-[120px] rounded-lg transform hover:scale-110 cursor-pointer transition-transform duration-300' />
            <div>
              <h1 className='text-lg text-white'>Villa With Amazing View</h1>
              <p className='text-slate-400'>$ 287.90</p>
            </div>
          </div>

          <div className='flex justify-center items-center gap-4 '>
            <img src={prop6} alt="prop5" className='w-[120px] rounded-lg transform hover:scale-110 cursor-pointer transition-transform duration-300' />
            <div>
              <h1 className='text-lg text-white'>Smart View From Beach</h1>
              <p className='text-slate-400'>$ 487.24</p>
            </div>
          </div>
        </div>
      </footer>

      <div id='icon-box' className='bg-red-600 p-4 rounded-full hover:bg-black cursor-pointer fixed lg:bottom-12 bottom-6 right-8'>
        <Link to="hero" spy={true} offset={-100} smooth={true}  >
          <FaArrowUp className='size-6 text-white' />
        </Link>

      </div>


      <div>
        <button onClick={toggleDarkMode} className='flex items-center p-4 rounded-full bg-amber-500 fixed lg:top-52 right-8 top-8'>
          {darkMode ? <FaMoon size={25} className='text-black' /> : <FaSun size={25} className='text-black' />}
        </button>
      </div>
 

    </>
  )
}

export default Footer
