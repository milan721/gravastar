import React, { useState } from 'react';
import Header from '../components/AdminHeader';
import Footer from '../../components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faChevronDown,faChevronUp,faFileArrowDown,faCopyright, faTrash,} from '@fortawesome/free-solid-svg-icons';

const AllBooks = () => {
 
  const [expandedIndex, setExpandedIndex] = useState(null);

  const handleToggle = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  
 

  return (
    <>
      <Header />

     
      <div className="flex justify-center items-center flex-col">
        <h3 className="mt-5 text-3xl font-medium">Collection-View</h3>
        <div className="flex my-8 w-full justify-center items-center">
          <input
            type="text"
            placeholder="search by title"
            className="border border-gray-200 placeholder-gray-200 p-2 w-1/4"
          />
          <button className="bg-blue-700 text-white py-2 px-3 shadow hover:border hover:border-blue-700 hover:text-blue-700 hover:bg-white">
            Search...
          </button>
        </div>
      </div>

 
      <div className="md:grid grid-cols-[1fr_4fr] gap-x-6 gap-y-6 md:py-10 md:px-10 p-5">

      
        <div className="space-y-4">
          

          
          <div className="bg-gray-100 rounded p-3 shadow">
            <button
              className="w-full flex justify-between items-center font-semibold text-lg"
              
            >
              <span>Topics</span>
              
              
            </button>

            <div
              className={`transition-all duration-500 overflow-hidden `}
            >
              <div className="space-y-2">
                <div>
                <h1 className='text-2xl font-medium'>Filters</h1>
                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="fiction" className='ms-3'>Abstract</label>
                </div>
  
                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="philosophy" className='ms-3'>Introduction</label>
                </div>
  
                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="romance" className='ms-3'>Section 1</label>
                </div>
  
                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="mystery/thiller" className='ms-3'>Section 2</label>
                </div>
  
                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="horror" className='ms-3'>Section 3</label>
                </div>
  
                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="auto/biography" className='ms-3'>Section 4</label>
                </div>

                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="self-help" className='ms-3'>Authors</label>
                </div>

                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="politics" className='ms-3'>References</label>
                </div>

              </div>
              </div>
            </div>
          </div>

          
        </div>

        <div className="flex flex-col w-full mt-10 md:mt-0 space-y-4">
        
       
          <div className="bg-gray-100 w-full p-2">
            <h2>
              Constraining the formation of black holes in short-period black
              hole low-mass X-ray binaries
            </h2>
            <p>Serena Repetto; Gijs Nelemans</p>
            <p>Monthly Notices of the Royal Astronomical Society</p>
            <p>
              Year: 2015 | Volume: 453, Issue: 3 | Journal Article | Publisher: OUP
            </p>
        
            <div className="flex grid-cols-2 gap-2">
              <button
                onClick={() => handleToggle(0)}
                className="flex items-center gap-2 mt-2 hover:text-gray-200 focus:outline-none"
              >
                <FontAwesomeIcon
                  icon={expandedIndex === 0 ? faChevronUp : faChevronDown}
                />
                <span>Abstract</span>
              </button>
              <FontAwesomeIcon
                className="flex items-center mt-3 hover:text-gray-200 focus:outline-none"
                icon={faFileArrowDown}
              />
              <FontAwesomeIcon
                className="flex items-center mt-3 hover:text-gray-200 focus:outline-none"
                icon={faCopyright}
              />
                <FontAwesomeIcon className="flex items-center mt-3 hover:text-red-600 focus:outline-none" icon={faTrash} />
            </div>
        
            {expandedIndex === 0 && (
              <div className="mt-2 bg-gray-200 p-3 text-sm">
                <p>
                  The formation of stellar-mass black holes (BHs) is still very
                  uncertain. Two main uncertainties are the amount of mass ejected in
                  the supernova (SN) event (if any) and the magnitude of the natal kick
                  (NK) the BH receives at birth (if any). Repetto et al., studying the
                  position of Galactic X-ray binaries containing BHs, found evidence for
                  BHs receiving high NKs at birth. In this paper, ...Show More
                </p>
                
              </div>
              
            )}
                        <div className="flex justify-center items-center gap-4 mt-4 mb-4 ">
      <button className="bg-red-700 text-white py-2 px-3 shadow hover:border hover:border-red-700 hover:text-red-700 hover:bg-white">Reject</button>
      <button className="bg-blue-700 text-white py-2 px-3 shadow hover:border hover:border-blue-700 hover:text-blue-700 hover:bg-white">Suggest for improvements</button>
      <button className="bg-green-700 text-white py-2 px-3 shadow hover:border hover:border-green-700 hover:text-green-700 hover:bg-white">Accept</button>
      
    </div>
          </div>
        
         
        
         
        
        </div>
      </div>

      <Footer />
    </>
  );
};

export default AllBooks;
