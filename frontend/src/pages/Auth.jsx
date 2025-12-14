import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import Header from '../users/components/Header'
import Footer from '../components/Footer'
import { loginAPI, registerAPI } from '../services/allApi'

const Auth = () => {
  const [register, setRegister] = useState(false)
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: ""
  })

 
  const handleRegister = async () => {
    await registerAPI(userDetails)
  }

  const handleLogin = async () => {
    await loginAPI(userDetails)
  }

  return (
    <>
      <Header />
      <div id='authPage' className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-900 via-black to-gray-800">
        <div className='md:grid grid-cols-3 w-full'>
          <div></div>

          <div className='flex justify-center items-center flex-col'>
            <h1 className='text-white mt-5 text-5xl'>Gravastar {register ? 'Register' : 'Login'}</h1>

           
            <form className='w-full max-w-md my-6 p-10 flex flex-col justify-center items-center mt-6 
              bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg'>
              
              <div
                style={{ width: '70px', height: '70px', borderRadius: '50%' }}
                className='border border-white flex justify-center items-center mb-4'
              >
                <FontAwesomeIcon icon={faUser} className='text-white fa-2x' />
              </div>

              <h1 className='text-white mt-2 text-3xl font-semibold'>
                {register ? 'Register' : 'Login'}
              </h1>

              {register && (
                <div className='mb-3 w-full mt-6'>
                  <input
                    value={userDetails.username}
                    onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })}
                    type="text"
                    placeholder='Username'
                    className='p-3 rounded placeholder-gray-300 bg-white/20 text-white w-full outline-none focus:ring-2 focus:ring-blue-500'
                  />
                </div>
              )}

              <div className='mb-3 w-full mt-4'>
                <input
                  value={userDetails.email}
                  onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })}
                  type="text"
                  placeholder='Email Id'
                  className='p-3 rounded placeholder-gray-300 bg-white/20 text-white w-full outline-none focus:ring-2 focus:ring-blue-500'
                />
              </div>

              <div className='mb-3 w-full mt-4'>
                <input
                  value={userDetails.password}
                  onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })}
                  type="password"
                  placeholder='Password'
                  className='p-3 rounded placeholder-gray-300 bg-white/20 text-white w-full outline-none focus:ring-2 focus:ring-blue-500'
                />
              </div>

              <div className='mb-4 w-full'>
                {register ? (
                  <button
                    type='button'
                    onClick={handleRegister}
                    className='bg-green-700 hover:bg-green-800 text-white w-full p-3 rounded transition'
                  >
                    REGISTER
                  </button>
                ) : (
                  <button
                    type='button'
                    onClick={handleLogin}
                    className='bg-blue-700 hover:bg-blue-800 text-white w-full p-3 rounded transition'
                  >
                    LOGIN
                  </button>
                )}
              </div>

              {!register && (
                <>
                  <p className='text-white text-center mt-3'>
                    ------------------------OR------------------------
                  </p>

                  <div className='mb-5 mt-3 w-full'>
                    <button
                      type='button'
                      className='bg-white text-black w-full p-3 rounded hover:bg-gray-200 transition'
                    >
                      Sign in with Google
                    </button>
                  </div>
                </>
              )}

              {register ? (
                <p className='text-white text-center mt-3 text-sm'>
                  Already a user?{' '}
                  <span
                    onClick={() => setRegister(false)}
                    className="text-blue-300 hover:underline cursor-pointer"
                  >
                    Login...
                  </span>
                </p>
              ) : (
                <p className='text-white text-center mt-3 text-sm'>
                  Are you a new user?{' '}
                  <span
                    onClick={() => setRegister(true)}
                    className="text-blue-300 hover:underline cursor-pointer"
                  >
                    Register...
                  </span>
                </p>
              )}
            </form>
          </div>

          <div></div>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Auth
