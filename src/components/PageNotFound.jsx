import React from 'react'

function PageNotFound() {
  return (
    <div className='flex flex-col items-center justify-center h-screen w-screen'>
      <img src="https://res.cloudinary.com/dybw1km5u/image/upload/v1752815575/Group_7520_dd9jyz.png"/>
      <h1 className='font-semibold text-xl'>Page Not Found.</h1>
      <p className='pt-4 text-center'>We are sorry, the page you requested could not be found.</p>
    </div>
  )
}

export default PageNotFound
