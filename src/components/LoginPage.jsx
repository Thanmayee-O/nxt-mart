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
          <img src="https://res.cloudinary.com/dybw1km5u/image/upload/v1752594835/Logo_2_ngn5cx.png" className='xl:w-[10vw] h-[15vh] sm:h-[20vh] w-[30vw] md:w-[20vw] md:h-[15vh]'/>
            <form type="submit" className="flex flex-col" onSubmit={onSubmitLogin}>
              <label className='ml-1 m-2'>Username</label>
               <div className='relative flex flex-row w-full'> 
              <input type="text" value={username} className='xl:w-[25vw] border-1 xl:ml-1 xl:p-1 w-[50vw] rounded-sm' onChange={onSetUserName}/>
              </div>
                 <label className='ml-1 m-2'>Password</label> 
                 <input type={showPassword ? 'text' : 'password'} className='xl:w-[25vw] border-1 xl:ml-1 xl:p-1 w-[50vw] rounded-sm' value={password} onChange={onSetPassword}/> 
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
