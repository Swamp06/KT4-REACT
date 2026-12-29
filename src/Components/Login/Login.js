import React from 'react'
import "./Login.css"
import { Link } from 'react-router-dom'
export default function Login() {
  return (
    <form>
        <input type='email' placeholder='Email'/>
        <input type='password' placeholder='Password'/>
        <Link to={"/"}><button>Login <span>→</span></button></Link>
    </form>
  )
}
