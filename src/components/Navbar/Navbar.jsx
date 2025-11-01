import React from 'react'
import  s  from './Navbar.module.scss'
const Navbar = () => {
  return (
    <>
    <nav className={s.navbar}>
        <h1 className={s.navbar__logo}>GITHUB FINDER</h1>
    </nav>
    </>
  )
}

export default Navbar