import { faPenNib, faPenToSquare, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'

const EditProfile = () => {
  const [offCanvasStatus,setOffCanvasStatus] = useState(false)
  return (
    <>
      <div>
       <button 
  onClick={()=>setOffCanvasStatus(true)} 
  className="bg-blue-500 rounded text-white px-4 py-2 hover:bg-white hover:border hover:border-blue-500 hover:text-blue-500 transition flex items-center justify-center gap-2"
>
  <FontAwesomeIcon icon={faPenToSquare}/> Edit
</button>

      </div>

      { offCanvasStatus && 
        <div>
          {/* Overlay */}
          <div className='fixed inset-0 bg-gray-500/75 transition-opacity w-full h-full z-40'></div>

          {/* Side panel */}
          <div className='bg-white h-full w-90 z-50 fixed top-0 left-0 shadow-lg'>
            <div className='bg-gray-800 px-4 py-4 flex justify-between items-center text-white text-2xl'>
              <h1>Edit User Profile</h1>
              <FontAwesomeIcon 
                icon={faXmark} 
                onClick={()=> setOffCanvasStatus(false)} 
                className='cursor-pointer hover:text-gray-300 transition' 
              />
            </div>

            <div className='flex flex-col items-center mt-6 px-5 overflow-y-auto'>
              {/* Profile Image */}
              <label htmlFor="imageFile" className="relative cursor-pointer">
                <input type="file" id="imageFile" style={{display:'none'}} />
                <img 
                  src="https://www.iconpacks.net/icons/2/free-user-icon-3297-thumb.png" 
                  alt="Profile" 
                  className="h-36 w-36 rounded-full border-2 border-gray-300"
                />
                <div className='absolute bottom-0 right-0 bg-amber-400 p-2 rounded-full w-10 h-10 flex justify-center items-center shadow-md hover:bg-amber-500 transition'>
                  <FontAwesomeIcon icon={faPenNib} className='text-white'/>
                </div>
              </label>

              {/* Input Fields */}
              <div className='mb-3 w-full mt-6 space-y-4'>
                <input type="text" placeholder="Username" className="p-2 bg-white rounded border border-gray-300 placeholder-gray-400 w-full focus:outline-none focus:ring-2 focus:ring-blue-400" />
                <input type="text" placeholder="password" className="p-2 bg-white rounded border border-gray-300 placeholder-gray-400 w-full focus:outline-none focus:ring-2 focus:ring-blue-400" />
                <input type="text" placeholder="Confirm Password" className="p-2 bg-white rounded border border-gray-300 placeholder-gray-400 w-full focus:outline-none focus:ring-2 focus:ring-blue-400" />
                <textarea rows={5} placeholder="Bio" className="p-2 bg-white rounded border border-gray-300 placeholder-gray-400 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none" />
              </div>

              {/* Buttons */}
              <div className='flex justify-end w-full mt-6 space-x-3'>
                <button className='bg-amber-500 rounded text-black px-5 py-2 hover:bg-white hover:border hover:border-amber-500 hover:text-amber-500 transition'>Reset</button>
                <button className='bg-green-500 rounded text-white px-5 py-2 hover:bg-white hover:border hover:border-green-500 hover:text-green-500 transition'>Submit</button>
              </div>
            </div>
          </div>
        </div>
      }
    </>
  )
}

export default EditProfile
