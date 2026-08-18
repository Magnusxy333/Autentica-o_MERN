import axios from 'axios'
import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom';

const Login = ({ setUser }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value})
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post("/api/users/login", formData);
      localStorage.setItem("token", res.data.token)
      console.log(res.data)
      setUser(res.data)
      navigate("/")
    } catch (err) {
      setError(err.response?.data?.message || "Login failed")
    }
  }
  
  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-200'>
      <div className='bg-white p-8 rounded-lg shadow-lg w-full max-w-md border boder-gray-200'>
        <h2 className='text-2xl font-bold mb-6 text-center text-gray-800'>
          Login
        </h2>
        {error && <p className='text-red-500 mb-4 text-sm'>{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className='mb-6'>
            <label className='block text-gray-600 text-sm font-medium'>
              Email
            </label>
            <input 
            className='w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none focus:border-blue-400' 
            type='email'
            name='email'
            value={formData.email}
            onChange={handleChange}
            placeholder='Enter your email'
            autoComplete='off'
            />
          </div>
          <div>
            <label className='block text-gray-600 text-sm font-medium'>
              Password
            </label>
            <input 
            className='w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none focus:border-blue-400' 
            type='password'
            name='password'
            value={formData.password}
            onChange={handleChange}
            placeholder='Enter your Password'
            />
          </div>
          <button className='mt-6 w-full bg-purple-800 text-white p-3 rounded-md hover:bg-purple-900 font-medium cursor-pointer'>
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login