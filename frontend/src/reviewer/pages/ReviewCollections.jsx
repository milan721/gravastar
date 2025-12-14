import React, { useEffect, useRef, useState } from 'react';
import Header from '../components/ReviewHeader';
import Footer from '../../components/Footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faChevronDown, faChevronUp, faFileArrowDown, faCopyright, faMagnifyingGlass, faTrash} from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const AllBooks = () => {

  const [expandedIndex, setExpandedIndex] = useState(null);
  const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState("All");
    const options = ["All", "Authors", "Articles", "Journals", "Conferences", "Books"];
    const dropdownRef = useRef(null);
  
   
    useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
          setOpen(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

  const handleToggle = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };


  const [openFilter, setOpenFilter] = useState(null);
  const [dateType, setDateType] = useState('range');

  const toggleFilter = (index) => {
    setOpenFilter(openFilter === index ? null : index);
  };

  return (
    <>
     

     
     <Header/>
      <header className="flex justify-center items-center">
           <div id="main" className="flex justify-center items-center w-full mb-10">
             <div className="md:grid grid-cols-3">
               <div></div>
     
               <div className="text-white flex justify-center items-center flex-col">
                 <h3 className="text-5xl text-center">Advancing Technology for Humanity</h3>
     
                
                 <div className="flex items-center w-full max-w-md bg-white shadow-sm mt-10 relative">
                  
                   <div className="relative" ref={dropdownRef}>
                     <button
                       onClick={() => setOpen(!open)}
                       className="px-4 py-3 text-gray-700 bg-white w-28 flex justify-between items-center focus:outline-none"
                     >
                       <span>{selected}</span>
                       <FontAwesomeIcon icon={open ? faChevronUp : faChevronDown} className="text-gray-500" />
                       
                     </button>
     
                     {open && (
                       <ul className="absolute left-0 top-full mt-1 w-28 bg-white shadow-md z-10">
                         {options.map((option) => (
                           <li
                             key={option}
                             className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-black"
                             onClick={() => {
                               setSelected(option);
                               setOpen(false);
                             }}
                           >
                             {option}
                           </li>
                         ))}
                       </ul>
                     )}
                   </div>
     
                  
                   <input
                     type="text"
                     placeholder="Search"
                     className="flex-grow py-3 px-4 text-gray-700 focus:outline-none placeholder-gray-400"
                   />
     
                  
                   <button className="px-4 text-blue-700 hover:text-blue-900">
                     <FontAwesomeIcon icon={faMagnifyingGlass} />
                   </button>
                 </div>
               </div>
     
               <div></div>
             </div>
           </div>
         </header>

     
      <div className="md:grid grid-cols-[1fr_4fr] gap-x-6 gap-y-6 md:py-10 md:px-10 p-5">

        
        <div className="space-y-4">
          
          <div className="bg-gray-100 rounded p-3 shadow">
            <button
              className="w-full flex justify-between items-center font-semibold text-lg"
              onClick={() => toggleFilter(0)}
            >
              <span>Date</span>
              <FontAwesomeIcon
                icon={openFilter === 0 ? faChevronUp : faChevronDown}
              />
            </button>

            <div
              className={`transition-all duration-500 overflow-hidden ${
                openFilter === 0 ? 'max-h-96 mt-3' : 'max-h-0'
              }`}
            >
              <div className="flex flex-col space-y-3">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="dateType"
                    value="range"
                    checked={dateType === 'range'}
                    onChange={(e) => setDateType(e.target.value)}
                  />
                  <span>Range</span>
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="dateType"
                    value="single"
                    checked={dateType === 'single'}
                    onChange={(e) => setDateType(e.target.value)}
                  />
                  <span>Single Year</span>
                </label>

              
                {dateType === 'range' ? (
                  <div className="flex gap-3 mt-2">
                    <input
                      type="number"
                      placeholder="Start Year"
                      className="border p-2 w-1/2"
                    />
                    <input
                      type="number"
                      placeholder="End Year"
                      className="border p-2 w-1/2"
                    />
                  </div>
                ) : (
                  <div className="mt-2">
                    <input
                      type="number"
                      placeholder="Enter Year"
                      className="border p-2 w-full"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* filter topics */}
          <div className="bg-gray-100 rounded p-3 shadow">
            <button
              className="w-full flex justify-between items-center font-semibold text-lg"
              onClick={() => toggleFilter(1)}
            >
              <span>Topics</span>
              <FontAwesomeIcon
                icon={openFilter === 1 ? faChevronUp : faChevronDown}
              />
            </button>

            <div
              className={`transition-all duration-500 overflow-hidden ${
                openFilter === 1 ? 'max-h-96 mt-3' : 'max-h-0'
              }`}
            >
              <div className="space-y-2">
                <div>
                <h1 className='text-2xl font-medium'>Filters</h1>
                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="fiction" className='ms-3'>Physics</label>
                </div>
  
                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="philosophy" className='ms-3'>Chemistry</label>
                </div>
  
                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="romance" className='ms-3'>Bio-engineering</label>
                </div>
  
                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="mystery/thiller" className='ms-3'>Nuclear Fusion</label>
                </div>
  
                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="horror" className='ms-3'>String theory</label>
                </div>
  
                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="auto/biography" className='ms-3'>Software</label>
                </div>

                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="self-help" className='ms-3'>AI</label>
                </div>

                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="politics" className='ms-3'>Chemical-engineering</label>
                </div>

              </div>
              </div>
            </div>
          </div>

         {/* filter */}
          <div className="bg-gray-100 rounded p-3 shadow">
            <button
              className="w-full flex justify-between items-center font-semibold text-lg"
              onClick={() => toggleFilter(2)}
            >
              <span>Publisher</span>
              <FontAwesomeIcon
                icon={openFilter === 2 ? faChevronUp : faChevronDown}
              />
            </button>

            <div
              className={`transition-all duration-500 overflow-hidden ${
                openFilter === 2 ? 'max-h-96 mt-3' : 'max-h-0'
              }`}
            >

              
              <div className="space-y-2">
                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="fiction" className='ms-3'>OUP</label>
                </div>
  
                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="philosophy" className='ms-3'>Cambridge University Press</label>
                </div>
  
                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="romance" className='ms-3'>Springer</label>
                </div>

                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="romance" className='ms-3'>Elsevier</label>
                </div>

                <div className='mt-3'>
                  <input type="radio" id='fiction' name='filter' />
                  <label htmlFor="romance" className='ms-3'>Wiley</label>
                </div>
                
              </div>
            </div>
          </div>
        </div>

        
      {/* research papers */}
<div className="flex flex-col w-full mt-10 md:mt-0 space-y-4">

  
  <div className="bg-gray-100 w-full p-2">
    <Link to={'/review-view'}>
      <h2>
        Constraining the formation of black holes in short-period black
        hole low-mass X-ray binaries
      </h2>
    </Link>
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
         <Link to={"/review-view"}> <button className="bg-blue-700 text-white py-2 px-3 shadow hover:border hover:border-blue-700 hover:text-blue-700 hover:bg-white">Review</button></Link>
          
        </div>
  </div>

 
  <div className="bg-gray-100 w-full p-2">
    <h2>Exploring the Role of Dark Matter in Galaxy Evolution</h2>
    <p>Jane Doe; John Smith</p>
    <p>Astrophysical Journal</p>
    <p>
      Year: 2019 | Volume: 870, Issue: 2 | Journal Article | Publisher: Springer
    </p>

    <div className="flex grid-cols-2 gap-2">
      <button
        onClick={() => handleToggle(1)}
        className="flex items-center gap-2 mt-2 hover:text-gray-200 focus:outline-none"
      >
        <FontAwesomeIcon
          icon={expandedIndex === 1 ? faChevronUp : faChevronDown}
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

    {expandedIndex === 1 && (
      <div className="mt-2 bg-gray-200 p-3 text-sm">
        <p>
          Dark matter plays a crucial role in the formation and stability of
          galaxies. This paper investigates the relationship between dark matter
          halos and observable galaxy structures across cosmic time...
        </p>
      </div>
    )}
  </div>


  <div className="bg-gray-100 w-full p-2">
    <h2>Quantum Computing and Information Theory</h2>
    <p>Albert Nguyen; Priya Patel</p>
    <p>Journal of Computational Physics</p>
    <p>
      Year: 2022 | Volume: 998 | Journal Article | Publisher: Elsevier
    </p>

    <div className="flex grid-cols-2 gap-2">
      <button
        onClick={() => handleToggle(2)}
        className="flex items-center gap-2 mt-2 hover:text-gray-200 focus:outline-none"
      >
        <FontAwesomeIcon
          icon={expandedIndex === 2 ? faChevronUp : faChevronDown}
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

    {expandedIndex === 2 && (
      <div className="mt-2 bg-gray-200 p-3 text-sm">
        <p>
          Quantum computing offers a fundamentally new way of processing
          information using quantum bits (qubits). This study explores recent
          advances in qubit coherence and error correction...
        </p>
      </div>
    )}
  </div>

</div>

      </div>

      <Footer />
    </>
  );
};

export default AllBooks;
