import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { IoIosMoon } from 'react-icons/io'
import { IoMdSunny } from 'react-icons/io'
import { HiOutlineBars3 } from 'react-icons/hi2'
import { AiOutlineClose } from 'react-icons/ai'

function Navbar() {

  const [showNav, setShowNav] = useState(false)
  const [darkTheme, setDarkTheme] = useState(localStorage.getItem('voting-app-theme'))
  const [isMobile, setIsMobile] = useState(window.innerWidth < 600)




 // track resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 600)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const closeNavMenu = () => {
    if(isMobile){
      setShowNav(false)
    }
    
  }

 
  const changeThemeHandler = () => {
    if (localStorage.getItem('voting-app-theme') === 'dark') {
      localStorage.setItem('voting-app-theme', 'light')
      setDarkTheme('light')
    } else {
      localStorage.setItem('voting-app-theme', 'dark')
      setDarkTheme('dark')
    }
  }

  useEffect(() => {
    document.body.className = darkTheme
  }, [darkTheme])

  return (
    <nav>
      <div className="container nav__container">
        <Link to="/" className="nav__logo">UOS Election Portal</Link>
        <div className="nav__menu">
          {(showNav || !isMobile) && (<ul>
            <li><NavLink to="/elections" onClick={closeNavMenu}>Elections</NavLink></li>
            <li><NavLink to="/results" onClick={closeNavMenu}>Results</NavLink></li>
            <li><NavLink to="/logout" onClick={closeNavMenu}>Logout</NavLink></li>
          </ul>)}
          <button className="theme__toggle-btn"onClick={changeThemeHandler}>{darkTheme === 'dark' ?<IoMdSunny/> : <IoIosMoon /> }</button>
          <button className="nav__toggle-btn" onClick={() => setShowNav(!showNav )}>{showNav ? <AiOutlineClose/> : <HiOutlineBars3/>}</button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
