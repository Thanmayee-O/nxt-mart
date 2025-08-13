import React, { use } from 'react'
import { useState } from 'react'
import { useNavigate , Navigate } from 'react-router-dom'
import Cookies from 'js-cookie'
function LoginPage() {
      const [showPassword,setShowPassword] = useState(false)
      const [username , setUserName] = useState('')
      const [password,setPassword] = useState('')
      const [errorMsg , setErrorMsg] = useState('')
      const [showSubmitError , setShowSubmitError] = useState(false)
      const navigate = useNavigate()
      const onChangePassword=()=>{
        setShowPassword(prev=>!prev)
      }
      const onSetPassword=(event)=>{
        setPassword(event.target.value)
      }
      const onSetUserName=(event)=>{
          setUserName(event.target.value)
      }
      const onSubmitSucess = (jwtToken)=>{
          Cookies.set('jwt_token',jwtToken,{expires:30})
          navigate('/home' , {replace:true})
      }
      const onSubmitFailure = (errorMsg)=>{
          setShowSubmitError(true)
          setErrorMsg(errorMsg)
      }
      function onSubmitLogin(event){
           event.preventDefault()
           async function authenticateFn(){
           const userDetails = {username,password}
           const url = 'https://apis.ccbp.in/login'
                const options={
                    method:"POST",
                    body:JSON.stringify(userDetails)
                }
                const response = await fetch(url,options)
                const data = await response.json()
                console.log(data)
                console.log(response)
                if(response.ok===true){
                    onSubmitSucess(data.jwt_token)
                }
                else{
                  onSubmitFailure(data.error_msg)
                }
           }
           authenticateFn()
      }
      const jwtToken = Cookies.get('jwt_token')
      if(jwtToken!==undefined){
         return <Navigate to='/home'/>
      }
  return (
    <div className="bg-[url('https://res.cloudinary.com/dybw1km5u/image/upload/v1752666752/Background_1_lhqtnn.png')] md:bg-[url('https://res.cloudinary.com/dybw1km5u/image/upload/v1752576147/Background_ycjguh.png')]  bg-cover h-screen w-screen flex flex-col justify-center items-center ">
       <div className='bg-[#ffffff] rounded-lg flex flex-col justify-center items-center xl:p-10 p-20 md:p-20 '>
          <img src="https://res.cloudinary.com/dybw1km5u/image/upload/v1752594835/Logo_2_ngn5cx.png" className='xl:w-[10vw] h-[15vh] sm:h-[20vh] w-[35vw] md:w-[25vw] md:h-[15vh]'/>
            <form type="submit" className="flex flex-col" onSubmit={onSubmitLogin}>
             
                
              <label className='ml-1 m-2'>Username</label>
              <div className='relative flex flex-row w-full'> 
                 <div className='flex flex-row w-full mr-2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.0} stroke="currentColor" className="size-5 xl:size-6 mt-1 ml-1 absolute xl:ml-2 xl:mt-1 md:mt-1">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>
              <input type="text" value={username} className='pl-7 xl:pl-9 sm:pl-2 sm:pb-2 md:pl-7 xl:w-[25vw] border-1 xl:ml-1 xl:p-1 w-[50vw] rounded-sm' onChange={onSetUserName}/>
              </div>
            </div>

              
              <label className='ml-1 m-2'>Password</label>
              <div  className='relative flex flex-row w-full'>
               <div className='flex flex-row w-full mr-2'>
                 {showPassword ?  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5 xl:size-6 mt-1 ml-1 absolute xl:ml-2 xl:mt-1 md:mt-1">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    </svg> : <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.0} stroke="currentColor" className="size-5 xl:size-6 mt-1 ml-1 absolute xl:ml-2 xl:mt-1 md:mt-1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                </svg> }
                 
              </div> 
               </div> 
                
                    <input type={showPassword ? 'text' : 'password'} className='pl-7 xl:pl-9 sm:pl-2 sm:pb-2 xl:w-[25vw] border-1 xl:ml-1 xl:p-1 w-[50vw] rounded-sm md:pl-7' value={password} onChange={onSetPassword}/> 
             
              <div className='flex flex-row p-3'>
                  <input type='checkbox' className='pt-5 accent-green-700' onChange={onChangePassword}/>
                  
                  <label className='pl-2'>Show password</label>
              </div>
              
                <button className={`text-[#ffffff] p-2 md:rounded-sm rounded-xl' ${username==="" || password==="" ? 'bg-[#B3B3B3]' : 'bg-[#088C03]'}`}>Login</button>
                 {showSubmitError && <p>{errorMsg}</p>}
            </form>
          
       </div>
    </div>
  )
}

export default LoginPage
