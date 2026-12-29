import React from 'react'
import "./Register.css"
import { Link } from 'react-router-dom'
export default function Register() {
  return (
    <form>
        <input type='text' placeholder='Name'/>
        <input type='text' placeholder='LastName'/>
        <input type='email' placeholder='Email'/>
        <input type='password' placeholder='Password'/>
        <Link to={"/"}><button>Register <span>→</span></button></Link>
    </form>
  )
}
