import React from 'react'
import { Link, useNavigate } from "react-router-dom";

const NotFound = () => {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-purple-950 text-white text-2xl font-bold'>
      404 - Page Not Found
      <Link to="/" className="text-white text-lg font-bold mt-3 underline">
         Go to Home
       </Link>
    </div>
  )
}

export default NotFound