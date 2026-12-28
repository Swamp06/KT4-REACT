import React from 'react'
import "./Header.css"
export default function Header() {
  return (
    <header>
        <div className='logo'>
            <a><img src='./images/logo.png'/></a>
        </div>
        <div className='nav_bar'>
            <a>Home</a>
            <a>Contact</a>
            <a>About</a>
            <a>Products</a>
            <button>Work with us <span>→</span></button>
        </div>
    </header>
  )
}
