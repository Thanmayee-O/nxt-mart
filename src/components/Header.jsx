import React from 'react'
import LoginPage from './LoginPage'
import { Link, replace, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie';
import { useState } from 'react';
function Header() {
  const navigate = useNavigate();
  const [color , setColor] = useState(false)
  const onClickLogOut = ()=>{
    Cookies.remove('jwt_token')
    navigate('/',{replace:true})
  }
  const onHome = ()=>{
      setColor(true)
  }
  console.log(onClickLogOut)
  return (
    <div className='flex flex-row justify-between p-3 bg-[#D8D8D833] z-50 '>
       <img src="https://res.cloudinary.com/dybw1km5u/image/upload/v1752594835/Logo_2_ngn5cx.png" className='h-16 w-22'/>
      <div>
        <ul  className='flex flex-row m-4'>
          <li>
              <Link to='/home' onClick={onHome} className={`${color ? "border-b-2 border-b-[#088C03] m-3 text-[#088C03]" : "m-3"}`}>Home</Link>
          </li>
          <li>
            <Link to='/cart' className='m-3'>Cart</Link>
          </li>
        <div className='flex flex-row'>
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5 mt-1 pr-0.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15" />
        </svg>
          <li> 
               <button onClick={onClickLogOut}>Logout</button>
          </li>
         
        </div>  
        </ul>
    </div>
    </div>
  )
}

export default Header
