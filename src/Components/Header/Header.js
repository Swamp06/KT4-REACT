import React from 'react'
import "./Header.css"
import { Link } from 'react-router-dom'
export default function Header() {
  return (
    <header>
        <div className='logo'>
            <Link className='Link' to={"/"}><img src='./images/logo.png'/></Link>
        </div>
        <div className='nav_bar'>
            <Link className='Link' to={"/"}>Home</Link>
            <Link className='Link' to={"/page2"}>Page2</Link>
            <Link className='Link' to={"/about"}>About</Link>
            <Link className='Link' to={"/register"}>Register</Link>
            <Link className='Link' to={"/login"}><button>Login <span>→</span></button></Link>
        </div>
    </header>
  )
}
