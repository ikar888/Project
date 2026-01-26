import { NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { CiMenuBurger } from 'react-icons/ci'
import axiosInstance from '../config/backendConfig'
import { useAuth } from '../AuthContext/AuthContext'

const NavBar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false)
  const { user, dispatch } = useAuth()
  const handleLogout = async() => {
    try {
      const response = await axiosInstance.post('api/v1/user/logout')
      alert(response.data.message)
      dispatch({ type: "LOGOUT" })
      navigate('/login')
    } catch (error) {
      alert(error.response)
    }
  }

  return (
    <>
    <nav className='bg-[#004f00]/[.286]'>
      <div className='h-16 items-center flex justify-between'>
        <div className='size-16'>
          <img src='/logo.png' alt='logo' />
        </div>
        <div className='hidden sm:block'>
          <ul className='flex'>
            {user && (
              <>
              <li className='text-gray-100 text-lg px-4'><NavLink to='/dashboard'>My Saved Recipe</NavLink></li>
              </>
            )}
            
            <li className='text-gray-100 text-lg px-4'><NavLink to='/'>Generate Recipe</NavLink></li>
            <li className='text-gray-100 text-lg px-4'><NavLink to='/about'>About</NavLink></li>

            {!user && (
              <>
              <li className='text-gray-100 text-lg px-4'><NavLink to='/login'>Login</NavLink></li>
              <li className='text-gray-100 text-lg px-4'><NavLink to='/signup'>Sign Up</NavLink></li>
              </>
            )}
            
            {user && (
              <>
              <li className='text-gray-100 text-lg px-4'><NavLink to='/login' onClick={handleLogout}>Logout</NavLink></li>
              </>
            )}
            
            
          </ul>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className='block sm:hidden px-4 text-3x1 text-white'><CiMenuBurger /></button>
      </div>

        <ul className={`${isOpen ? 'block' : 'hidden'} sm:hidden bg-gray-100 space-y-2 pb-3`}>

          {user && (
              <>
              <li className='text-gray-600 text-lg px-4 block'><NavLink to='/dashboard'>My Saved Recipe</NavLink></li>
              </>
            )}

          <li className='text-gray-600 text-lg px-4 block'><NavLink to='/'>Generate Recipe</NavLink></li>
          <li className='text-gray-600 text-lg px-4 block'><NavLink to='/about'>About</NavLink></li>

          {!user && (
              <>
              <li className='text-gray-600 text-lg px-4 block'><NavLink to='/login'>Login</NavLink></li>
              <li className='text-gray-600 text-lg px-4 block'><NavLink to='/signup'>Sign Up</NavLink></li>
              </>
            )}

          {user && (
              <>
              <li className='text-gray-600 text-lg px-4 block'><NavLink to='/home' onClick={handleLogout}>Logout</NavLink></li>
              </>
            )}
        </ul>

    </nav>
    </>
  )
}
export default NavBar;