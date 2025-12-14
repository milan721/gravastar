import React, { useState } from "react";
import Header from "../components/AdminHeader";
import Footer from "../../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faSquarePlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import EditProfile from "../components/AdminProfile";
import {faChevronDown,faChevronUp,faFileArrowDown,faCopyright,} from '@fortawesome/free-solid-svg-icons';
import { Link } from "react-router-dom";

const Profile = () => {
  const [publishStatus, setPublishStatus] = useState(true);
  const [statusStatus, setStatusStatus] = useState(false);
  const [contributionStatus, setContributionStatus] = useState(false);
  const [reviewerStatus, setReviewerStatus] = useState(false);
  const [addStatus, setAddStatus] = useState(false);
  const [dashStatus, setDashStatus] = useState(false);
  const[reviewStatus,setReviewStatus] = useState(false)
      const[userStatus,setUserStatus] = useState(false)

    const [expandedIndex, setExpandedIndex] = useState(null);
  
    const handleToggle = (index) => {
      setExpandedIndex(expandedIndex === index ? null : index);
    };

  return (
    <>
      <Header />
      <div style={{ height: "200px" }} className="bg-gray-500"></div>

      <div
        style={{
          height: "230px",
          width: "230px",
          borderRadius: "50%",
          marginLeft: "70px",
          marginTop: "-130px",
        }}
        className="bg-white p-3"
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135823.png"
          alt="profile pic"
        />
      </div>
      <div className="flex px-20 mt-5 gap-10">
        <p className="flex justify-center items-center">
          <span className="text-3xl">Hans Lauda</span>{" "}
          <FontAwesomeIcon
            icon={faCircleCheck}
            className="text-blue-500 ms-2"
          />
        </p>
        <EditProfile />
      </div>
      <p className="md:px-20 px-5 my-5 text-justify">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure laborum,
        tenetur pariatur hic quibusdam nisi saepe sapiente numquam. Voluptates
        doloremque molestiae quo voluptatibus placeat quae totam magnam quia
        reiciendis quisquam.
      </p>

      {/* tab */}

      <div className="md:px-20">
        <div className="flex justify-center items-center my-5">
  <p
    onClick={() => {
      setPublishStatus(true);
      setStatusStatus(false);
      setContributionStatus(false);
      setReviewerStatus(false);
      setAddStatus(false);
      setDashStatus(false);
    }}
    className={
      publishStatus
        ? "p-4 text-blue-800 border-1 border-t border-r border-gray-200 rounded cursor-pointer"
        : statusStatus
        ? "p-4 text-black border-b border-gray-200"
        : "p-4 text-black border-b border-gray-200"
    }
  >
    Publish Research
  </p>

  <p
    onClick={() => {
      setPublishStatus(false);
      setStatusStatus(true);
      setContributionStatus(false);
      setReviewerStatus(false);
      setAddStatus(false);
      setDashStatus(false);
    }}
    className={
      publishStatus
        ? "p-4 text-black border-b border-gray-200"
        : statusStatus
        ? "p-4 text-blue-800 border-1 border-t border-r border-gray-200 rounded cursor-pointer"
        : "p-4 text-black border-b border-gray-200"
    }
  >
    Publish Status
  </p>

  <p
    onClick={() => {
      setPublishStatus(false);
      setStatusStatus(false);
      setContributionStatus(true);
      setReviewerStatus(false);
      setAddStatus(false);
      setDashStatus(false);
    }}
    className={
      publishStatus
        ? "p-4 text-black border-b border-gray-200"
        : statusStatus
        ? "p-4 text-black border-b border-gray-200"
        : contributionStatus
        ? "p-4 text-blue-800 border-1 border-t border-r border-gray-200 rounded cursor-pointer"
        : "p-4 text-black border-b border-gray-200"
    }
  >
    Contributions
  </p>

  <p
    onClick={() => {
      setPublishStatus(false);
      setStatusStatus(false);
      setContributionStatus(false);
      setReviewerStatus(true);
      setAddStatus(false);
      setDashStatus(false);
    }}
    className={
      reviewerStatus
        ? "p-4 text-blue-800 border-1 border-t border-r border-gray-200 rounded cursor-pointer"
        : "p-4 text-black border-b border-gray-200"
    }
  >
    Review
  </p>

  <p
    onClick={() => {
      setPublishStatus(false);
      setStatusStatus(false);
      setContributionStatus(false);
      setReviewerStatus(false);
      setAddStatus(true);
      setDashStatus(false);
    }}
    className={
      addStatus
        ? "p-4 text-blue-800 border-1 border-t border-r border-gray-200 rounded cursor-pointer"
        : "p-4 text-black border-b border-gray-200"
    }
  >
    Add to Grid
  </p>

  <p
    onClick={() => {
      setPublishStatus(false);
      setStatusStatus(false);
      setContributionStatus(false);
      setReviewerStatus(false);
      setAddStatus(false);
      setDashStatus(true);
    }}
    className={
      dashStatus
        ? "p-4 text-blue-800 border-1 border-t border-r border-gray-200 rounded cursor-pointer"
        : "p-4 text-black border-b border-gray-200"
    }
  >
    Dashboard
  </p>
</div>



        {/* contents */}

            {publishStatus && <div className="bg-gray-200 p-10 mt-20 mb-20 rounded">
                <h1 className="text-center text-3xl font-medium">Publish Research</h1>
                <div className="md:grid grid-cols-2 mt-5 w-full ">
                    <div className="">
                        <div className="mb-3">
                            <textarea rows={5} type="text" placeholder="Abstract" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                        </div>
                    

                    <div>
                        <div className="mb-3">
                            <textarea rows={5} type="text" placeholder="Introduction" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                        </div>
                    </div>

                    <div>
                        <div className="mb-3">
                            <textarea rows={5} type="text" placeholder="Section 1" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                        </div>
                    </div>

                    <div>
                        <div className="mb-3">
                            <textarea rows={5} type="text" placeholder="Section 2" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                        </div>
                    </div>

                    <div>
                        <div className="mb-3">
                            <textarea rows={5} type="text" placeholder="Section 3" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                        </div>
                    </div>

                   

                    
                    </div>

                   <div className="md:mx-5">
                        <div>
                            <div className="mb-3">
                                <textarea rows={5} type="text" placeholder="Section 4" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                            </div>
                        </div>
    
                        <div>
                            <div className="mb-3">
                                <textarea rows={3} type="text" placeholder="Authors" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                            </div>
                        </div>
    
                        <div>
                            <div className="mb-3">
                                <textarea rows={5} type="text" placeholder="Keywords" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                            </div>
                        </div>
    
                        <div>
                            <div className="mb-3">
                                <textarea rows={5} type="text" placeholder="References" className="p-2 bg-white rounded placeholder-gray-300 w-full" />
                            </div>

                            <div className="mb-3 flex justify-center items-center w-full mt-10">
                                <label htmlFor="imageFile">
                                    <input type="file" id="imageFile" style={{display:'none'}} />
                                    <img src="https://png.pngtree.com/png-vector/20221016/ourmid/pngtree-upload-file-vector-single-icon-clipart-transparent-background-png-image_6318311.png" alt="img upload" style={{height:'200px',width:'200px'}} />
                                </label>
                            </div>

                            <div className="mb-3 flex justify-center items-center">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThhrp5BsNxMypWsweurtwKCjTHtMV_WXJnxw&s" alt="" style={{height:'80px',width:'80px'}}/>
                                <FontAwesomeIcon icon={faSquarePlus} className="fa-2x  ms-3"/>
                            </div>

                        </div>
                   </div>

                </div>

                <div className="flex justify-end">
                  <button className="bg-amber-500 rounded text-black p-3 hover:bg-white hover:border hover:border-amber-500 hover:text-amber-500">Reset</button>
                  <button className="bg-green-500 rounded text-white p-3 hover:bg-white hover:border hover:border-green-500 hover:text-green-500 ms-4">Submit</button>
                </div>
                

                </div>}








            {statusStatus && 
            <div className="p-10 my-20 shadow rounded">
              <div className="flex flex-col w-full mt-10 md:mt-0 space-y-4">

  <div className="bg-gray-100 w-full p-2 ">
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
      <button className="flex items-center gap-2 mt-2 hover:text-gray-200 focus:outline-none">
        <span>Abstract</span>
      </button>
    </div>

    <div className="mt-2 bg-gray-200 p-3 text-sm rounded">
      <p>
        The formation of stellar-mass black holes (BHs) is still very
        uncertain. Two main uncertainties are the amount of mass ejected in
        the supernova (SN) event (if any) and the magnitude of the natal kick
        (NK) the BH receives at birth (if any). Repetto et al., studying the
        position of Galactic X-ray binaries containing BHs, found evidence for
        BHs receiving high NKs at birth. In this paper, ...Show More
      </p>
    </div>
    <div className="flex justify-center items-center gap-4 mt-4 mb-4">
      <button className="bg-blue-700 text-white py-2 px-3 shadow hover:border hover:border-blue-700 hover:text-blue-700 hover:bg-white">Pending for review</button>
      <button className="bg-green-700 text-white py-2 px-3 shadow hover:border hover:border-green-700 hover:text-green-700 hover:bg-white">Accepted</button>
      <button className="bg-red-700 text-white py-2 px-3 shadow hover:border hover:border-red-700 hover:text-red-700 hover:bg-white">Rejected</button>
    </div>
  </div>

  <div className=" bg-gray-100 w-full p-2 rounded">
    <h2>Exploring the Role of Dark Matter in Galaxy Evolution</h2>
    <p>Jane Doe; John Smith</p>
    <p>Astrophysical Journal</p>
    <p>
      Year: 2019 | Volume: 870, Issue: 2 | Journal Article | Publisher: Springer
    </p>

    <div className="flex grid-cols-2 gap-2">
      <button className="flex items-center gap-2 mt-2 hover:text-gray-200 focus:outline-none">
        <span>Abstract</span>
      </button>
    </div>

    <div className="mt-2 bg-gray-200 p-3 text-sm rounded">
      <p>
        Dark matter plays a crucial role in the formation and stability of
        galaxies. This paper investigates the relationship between dark matter
        halos and observable galaxy structures across cosmic time...
      </p>
    </div>
    <div className="flex justify-center items-center gap-4 mt-4 mb-4">
      <button className="bg-blue-700 text-white py-2 px-3 shadow hover:border hover:border-blue-700 hover:text-blue-700 hover:bg-white">Pending for review</button>
      <button className="bg-green-700 text-white py-2 px-3 shadow hover:border hover:border-green-700 hover:text-green-700 hover:bg-white">Accepted</button>
      <button className="bg-red-700 text-white py-2 px-3 shadow hover:border hover:border-red-700 hover:text-red-700 hover:bg-white">Rejected</button>
    </div>
  </div>

  <div className=" bg-gray-100 w-full p-2 rounded">
    <h2>Quantum Computing and Information Theory</h2>
    <p>Albert Nguyen; Priya Patel</p>
    <p>Journal of Computational Physics</p>
    <p>
      Year: 2022 | Volume: 998 | Journal Article | Publisher: Elsevier
    </p>

    <div className="flex grid-cols-2 gap-2">
      <button className="flex items-center gap-2 mt-2 hover:text-gray-200 focus:outline-none">
        <span>Abstract</span>
      </button>
    </div>

    <div className="mt-2 bg-gray-200 p-3 text-sm rounded">
      <p>
        Quantum computing offers a fundamentally new way of processing
        information using quantum bits (qubits). This study explores recent
        advances in qubit coherence and error correction...
      </p>
    </div>
    <div className="flex justify-center items-center gap-4 mt-4 mb-4 ">
      <button className="bg-blue-700 text-white py-2 px-3 shadow hover:border hover:border-blue-700 hover:text-blue-700 hover:bg-white">Pending for review</button>
      <button className="bg-green-700 text-white py-2 px-3 shadow hover:border hover:border-green-700 hover:text-green-700 hover:bg-white">Accepted</button>
      <button className="bg-red-700 text-white py-2 px-3 shadow hover:border hover:border-red-700 hover:text-red-700 hover:bg-white">Rejected</button>
    </div>
  </div>

</div>

              </div>}






















            {contributionStatus && <div className="p-10 my-20 shadow rounded">
              <div className="bg-gray-100 p-4 rounded">
                <div className="md:grid grid-cols">
                 <div className="flex flex-col w-full mt-10 md:mt-0 space-y-4">
                 
                   
                   <div className="bg-gray-200 w-full p-2 rounded">
                    <Link to={"/admin-view"}>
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
                         className="flex items-center gap-2 mt-2 hover:text-gray-600 focus:outline-none"
                       >
                         <FontAwesomeIcon
                           icon={expandedIndex === 0 ? faChevronUp : faChevronDown}
                         />
                         <span>Abstract</span>
                       </button>
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faFileArrowDown}
                       />
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faCopyright}
                       />
                       <FontAwesomeIcon className="flex items-center mt-3 hover:text-red-600 focus:outline-none" icon={faTrash} />
                     </div>
                 
                     {expandedIndex === 0 && (
                       <div className="mt-2 bg-gray-300 p-3 text-sm rounded">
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
                   </div>
                 
                   
                   <div className="bg-gray-200 w-full p-2 rounded">
                     <h2>Exploring the Role of Dark Matter in Galaxy Evolution</h2>
                     <p>Jane Doe; John Smith</p>
                     <p>Astrophysical Journal</p>
                     <p>
                       Year: 2019 | Volume: 870, Issue: 2 | Journal Article | Publisher: Springer
                     </p>
                 
                     <div className="flex grid-cols-2 gap-2">
                       <button
                         onClick={() => handleToggle(1)}
                         className="flex items-center gap-2 mt-2 hover:text-gray-600 focus:outline-none"
                       >
                         <FontAwesomeIcon
                           icon={expandedIndex === 1 ? faChevronUp : faChevronDown}
                         />
                         <span>Abstract</span>
                       </button>
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faFileArrowDown}
                       />
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faCopyright}
                       />
                        <FontAwesomeIcon className="flex items-center mt-3 hover:text-red-600 focus:outline-none" icon={faTrash} />
                     </div>
                 
                     {expandedIndex === 1 && (
                       <div className="mt-2 bg-gray-300 p-3 text-sm rounded">
                         <p>
                           Dark matter plays a crucial role in the formation and stability of
                           galaxies. This paper investigates the relationship between dark matter
                           halos and observable galaxy structures across cosmic time...
                         </p>
                       </div>
                     )}
                   </div>
                 
                   <div className="bg-gray-200 w-full p-2 rounded">
                     <h2>Quantum Computing and Information Theory</h2>
                     <p>Albert Nguyen; Priya Patel</p>
                     <p>Journal of Computational Physics</p>
                     <p>
                       Year: 2022 | Volume: 998 | Journal Article | Publisher: Elsevier
                     </p>
                 
                     <div className="flex grid-cols-2 gap-2">
                       <button
                         onClick={() => handleToggle(2)}
                         className="flex items-center gap-2 mt-2 hover:text-gray-600 focus:outline-none"
                       >
                         <FontAwesomeIcon
                           icon={expandedIndex === 2 ? faChevronUp : faChevronDown}
                         />
                         <span>Abstract</span>
                       </button>
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faFileArrowDown}
                       />
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faCopyright}
                       />
                        <FontAwesomeIcon className="flex items-center mt-3 hover:text-red-600 focus:outline-none" icon={faTrash} />
                     </div>
                 
                     {expandedIndex === 2 && (
                       <div className="mt-2 bg-gray-300 p-3 text-sm rounded">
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
              </div>

                

              </div>}

            {reviewerStatus && <div className="p-10 my-20 shadow rounded">
              <div className="bg-gray-100 p-4 rounded">
                <div className="md:grid grid-cols">
                 <div className="flex flex-col w-full mt-10 md:mt-0 space-y-4">
                 
                 
                   <div className="bg-gray-200 w-full p-2 rounded">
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
                         className="flex items-center gap-2 mt-2 hover:text-gray-600 focus:outline-none"
                       >
                         <FontAwesomeIcon
                           icon={expandedIndex === 0 ? faChevronUp : faChevronDown}
                         />
                         <span>Abstract</span>
                       </button>
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faFileArrowDown}
                       />
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faCopyright}
                       />
                       
                     </div>
                 
                     {expandedIndex === 0 && (
                       <div className="mt-2 bg-gray-300 p-3 text-sm rounded">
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
     <Link to={"/admin-view"}> <button className="bg-blue-700 text-white py-2 px-3 shadow hover:border hover:border-blue-700 hover:text-blue-700 hover:bg-white">Review</button></Link>
      
    </div>
                   </div>
                 
                
                   <div className="bg-gray-200 w-full p-2 rounded">
                     <h2>Exploring the Role of Dark Matter in Galaxy Evolution</h2>
                     <p>Jane Doe; John Smith</p>
                     <p>Astrophysical Journal</p>
                     <p>
                       Year: 2019 | Volume: 870, Issue: 2 | Journal Article | Publisher: Springer
                     </p>
                 
                     <div className="flex grid-cols-2 gap-2">
                       <button
                         onClick={() => handleToggle(1)}
                         className="flex items-center gap-2 mt-2 hover:text-gray-600 focus:outline-none"
                       >
                         <FontAwesomeIcon
                           icon={expandedIndex === 1 ? faChevronUp : faChevronDown}
                         />
                         <span>Abstract</span>
                       </button>
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faFileArrowDown}
                       />
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faCopyright}
                       />
                     </div>
                 
                     {expandedIndex === 1 && (
                       <div className="mt-2 bg-gray-300 p-3 text-sm rounded">
                         <p>
                           Dark matter plays a crucial role in the formation and stability of
                           galaxies. This paper investigates the relationship between dark matter
                           halos and observable galaxy structures across cosmic time...
                         </p>
                       </div>
                     )}
                     <div className="flex justify-center items-center gap-4 mt-4 mb-4 ">
      <button className="bg-blue-700 text-white py-2 px-3 shadow hover:border hover:border-blue-700 hover:text-blue-700 hover:bg-white">Review</button>
      
    </div>
                   </div>
                 
                   
                   <div className="bg-gray-200 w-full p-2 rounded">
                     <h2>Quantum Computing and Information Theory</h2>
                     <p>Albert Nguyen; Priya Patel</p>
                     <p>Journal of Computational Physics</p>
                     <p>
                       Year: 2022 | Volume: 998 | Journal Article | Publisher: Elsevier
                     </p>
                 
                     <div className="flex grid-cols-2 gap-2">
                       <button
                         onClick={() => handleToggle(2)}
                         className="flex items-center gap-2 mt-2 hover:text-gray-600 focus:outline-none"
                       >
                         <FontAwesomeIcon
                           icon={expandedIndex === 2 ? faChevronUp : faChevronDown}
                         />
                         <span>Abstract</span>
                       </button>
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faFileArrowDown}
                       />
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faCopyright}
                       />
                     </div>
                 
                     {expandedIndex === 2 && (
                       <div className="mt-2 bg-gray-300 p-3 text-sm rounded">
                         <p>
                           Quantum computing offers a fundamentally new way of processing
                           information using quantum bits (qubits). This study explores recent
                           advances in qubit coherence and error correction...
                         </p>
                       </div>
                     )}
                     <div className="flex justify-center items-center gap-4 mt-4 mb-4 ">
      <button className="bg-blue-700 text-white py-2 px-3 shadow hover:border hover:border-blue-700 hover:text-blue-700 hover:bg-white">Review</button>
      
    </div>
                   </div>
                 
                 </div>
                </div>
              </div>

                

              </div>}


                          {addStatus && <div className="p-10 my-20 shadow rounded">
              <div className="bg-gray-100 p-4 rounded">
                <div className="md:grid grid-cols">
                 <div className="flex flex-col w-full mt-10 md:mt-0 space-y-4">
                 
                  
                   <div className="bg-gray-200 w-full p-2 rounded">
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
                         className="flex items-center gap-2 mt-2 hover:text-gray-600 focus:outline-none"
                       >
                         <FontAwesomeIcon
                           icon={expandedIndex === 0 ? faChevronUp : faChevronDown}
                         />
                         <span>Abstract</span>
                       </button>
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faFileArrowDown}
                       />
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faCopyright}
                       />
                     </div>
                 
                     {expandedIndex === 0 && (
                       <div className="mt-2 bg-gray-300 p-3 text-sm rounded">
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
                         <p className="border border-green-600 bg-white text-black py-2 px-3 shadow ">Accepted</p>
      <button className="bg-green-700 text-white py-2 px-3 shadow hover:border hover:border-green-700 hover:text-green-700 hover:bg-white">Add to Grid</button>
      
    </div>
                   </div>
                 
                   
                   <div className="bg-gray-200 w-full p-2 rounded">
                     <h2>Exploring the Role of Dark Matter in Galaxy Evolution</h2>
                     <p>Jane Doe; John Smith</p>
                     <p>Astrophysical Journal</p>
                     <p>
                       Year: 2019 | Volume: 870, Issue: 2 | Journal Article | Publisher: Springer
                     </p>
                 
                     <div className="flex grid-cols-2 gap-2">
                       <button
                         onClick={() => handleToggle(1)}
                         className="flex items-center gap-2 mt-2 hover:text-gray-600 focus:outline-none"
                       >
                         <FontAwesomeIcon
                           icon={expandedIndex === 1 ? faChevronUp : faChevronDown}
                         />
                         <span>Abstract</span>
                       </button>
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faFileArrowDown}
                       />
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faCopyright}
                       />
                     </div>
                 
                     {expandedIndex === 1 && (
                       <div className="mt-2 bg-gray-300 p-3 text-sm rounded">
                         <p>
                           Dark matter plays a crucial role in the formation and stability of
                           galaxies. This paper investigates the relationship between dark matter
                           halos and observable galaxy structures across cosmic time...
                         </p>
                       </div>
                     )}
                     <div className="flex justify-center items-center gap-4 mt-4 mb-4 ">
                       <p className="border border-green-600 bg-white text-black py-2 px-3 shadow ">Accepted</p>
      <button className="bg-green-700 text-white py-2 px-3 shadow hover:border hover:border-green-700 hover:text-green-700 hover:bg-white">Add to Grid</button>
      
    </div>
                   </div>
                 
                
                   <div className="bg-gray-200 w-full p-2 rounded">
                     <h2>Quantum Computing and Information Theory</h2>
                     <p>Albert Nguyen; Priya Patel</p>
                     <p>Journal of Computational Physics</p>
                     <p>
                       Year: 2022 | Volume: 998 | Journal Article | Publisher: Elsevier
                     </p>
                 
                     <div className="flex grid-cols-2 gap-2">
                       <button
                         onClick={() => handleToggle(2)}
                         className="flex items-center gap-2 mt-2 hover:text-gray-600 focus:outline-none"
                       >
                         <FontAwesomeIcon
                           icon={expandedIndex === 2 ? faChevronUp : faChevronDown}
                         />
                         <span>Abstract</span>
                       </button>
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faFileArrowDown}
                       />
                       <FontAwesomeIcon
                         className="flex items-center mt-3 hover:text-gray-600 focus:outline-none"
                         icon={faCopyright}
                       />
                     </div>
                 
                     {expandedIndex === 2 && (
                       <div className="mt-2 bg-gray-300 p-3 text-sm rounded">
                         <p>
                           Quantum computing offers a fundamentally new way of processing
                           information using quantum bits (qubits). This study explores recent
                           advances in qubit coherence and error correction...
                         </p>
                       </div>
                     )}
                     <div className="flex justify-center items-center gap-4 mt-4 mb-4 ">
                        <p className="border border-green-600 bg-white text-black py-2 px-3 shadow ">Accepted</p>
      <button className="bg-green-700 text-white py-2 px-3 shadow hover:border hover:border-green-700 hover:text-green-700 hover:bg-white">Add to Grid</button>
      
    </div>
                   </div>
                 
                 </div>
                </div>
              </div>

                

              </div>}


                          {dashStatus && (
  <div className="p-10 my-20 shadow rounded">
    <div className="bg-gray-100 p-4 rounded">
     
      <div className="flex justify-center items-center my-5">
        <p
          onClick={() => {
            setReviewStatus(true);
            setUserStatus(false);
          }}
          className={
            reviewStatus
              ? "p-4 text-blue-800 border-1 border-t border-r border-gray-200 rounded cursor-pointer"
              : "p-4 text-black border-b border-gray-200"
          }
        >
          Reviewers
        </p>

        <p
          onClick={() => {
            setReviewStatus(false);
            setUserStatus(true);
          }}
          className={
            userStatus
              ? "p-4 text-blue-800 border-1 border-t border-r border-gray-200 rounded cursor-pointer"
              : "p-4 text-black border-b border-gray-200"
          }
        >
          Users
        </p>
      </div>

     
      {reviewStatus && (
        <div className="p-6 mt-10 bg-white rounded shadow">
           <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full justify-items-center mt-10 md:mt-0'>

  
    <div className="max-w-sm w-full bg-white border border-gray-200 rounded-lg shadow overflow-hidden flex flex-col h-full">
      <div className="h-64 w-full">
        <img
          className="object-cover object-center w-full h-full"
          src="https://globalnews.ca/wp-content/uploads/2013/11/ryangosling.jpg?quality=65&strip=all"
          alt="Card image"
        />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h5 className="mb-1 text-2xl font-bold tracking-tight text-gray-900">
          James Doakes
        </h5>
        <p className="mb-3 text-sm text-gray-500 italic">MIT, USA</p>
        <p className="mb-3 font-normal text-gray-700">
          SpectralFormer: Rethinking Hyperspectral Image Classification With Transformers.
        </p>

        <div className="mt-auto">
          <a
  href="#"
  className="inline-flex items-center px-4 py-2 text-sm font-medium text-center border border-red-700 bg-white text-red-700 shadow hover:bg-red-700 hover:text-white rounded-md transition-colors duration-200"
>
        Remove
</a>

 

          <p className="font-normal text-gray-700 mt-3 mb-3">
            MORE FROM James Doakes
          </p>
        </div>
      </div>
    </div>

 
    <div className="max-w-sm w-full bg-white border border-gray-200 rounded-lg shadow overflow-hidden flex flex-col h-full">
      <div className="h-64 w-full">
        <img
          className="object-cover object-center w-full h-full"
          src="https://globalnews.ca/wp-content/uploads/2013/11/ryangosling.jpg?quality=65&strip=all"
          alt="Card image"
        />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h5 className="mb-1 text-2xl font-bold tracking-tight text-gray-900">
          Viswam N. Vishnu.
        </h5>
        <p className="mb-3 text-sm text-gray-500 italic">MIT, USA</p>
        <p className="mb-3 font-normal text-gray-700">
          Quantum Internet Addressing.
        </p>

        <div className="mt-auto">
          <a
  href="#"
  className="inline-flex items-center px-4 py-2 text-sm font-medium text-center border border-red-700 bg-white text-red-700 shadow hover:bg-red-700 hover:text-white rounded-md transition-colors duration-200"
>
        Remove
</a>

          <p className="font-normal text-gray-700 mt-3 mb-3">
            MORE FROM Viswam N. Vishnu.
          </p>
        </div>
      </div>
    </div>

   
    <div className="max-w-sm w-full bg-white border border-gray-200 rounded-lg shadow overflow-hidden flex flex-col h-full">
      <div className="h-64 w-full">
        <img
          className="object-cover object-center w-full h-full"
          src="https://globalnews.ca/wp-content/uploads/2013/11/ryangosling.jpg?quality=65&strip=all"
          alt="Card image"
        />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h5 className="mb-1 text-2xl font-bold tracking-tight text-gray-900">
          Sidharth G. K.
        </h5>
        <p className="mb-3 text-sm text-gray-500 italic">Stanford University, USA</p>
        <p className="mb-3 font-normal text-gray-700">
          Generative Causality-driven Network for Graph Multi-task Learning
        </p>

        <div className="mt-auto">
          <a
  href="#"
  className="inline-flex items-center px-4 py-2 text-sm font-medium text-center border border-red-700 bg-white text-red-700 shadow hover:bg-red-700 hover:text-white rounded-md transition-colors duration-200"
>
        Remove
</a>

 
          <p className="font-normal text-gray-700 mt-3 mb-3">
            MORE FROM Sidharth G. K.
          </p>
        </div>
      </div>
    </div>

  
    <div className="max-w-sm w-full bg-white border border-gray-200 rounded-lg shadow overflow-hidden flex flex-col h-full">
      <div className="h-64 w-full">
        <img
          className="object-cover object-center w-full h-full"
          src="https://globalnews.ca/wp-content/uploads/2013/11/ryangosling.jpg?quality=65&strip=all"
          alt="Card image"
        />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h5 className="mb-1 text-2xl font-bold tracking-tight text-gray-900">
          Sruthy Shibu
        </h5>
        <p className="mb-3 text-sm text-gray-500 italic">SNU, South Korea</p>
        <p className="mb-3 font-normal text-gray-700">
          SpectralFormer: Rethinking Hyperspectral Image Classification With Transformers.
        </p>

        <div className="mt-auto">
          <a
  href="#"
  className="inline-flex items-center px-4 py-2 text-sm font-medium text-center border border-red-700 bg-white text-red-700 shadow hover:bg-red-700 hover:text-white rounded-md transition-colors duration-200"
>
        Remove
</a>


          <p className="font-normal text-gray-700 mt-3 mb-3">
            MORE FROM Sruthy Shibu
          </p>
        </div>
      </div>
    </div>
  </div>
        </div>
      )}

      
      {userStatus && (
        <div className="p-6 mt-10 bg-white rounded shadow">
           <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full justify-items-center mt-10 md:mt-0'>

    <div className="max-w-sm w-full bg-white border border-gray-200 rounded-lg shadow overflow-hidden flex flex-col h-full">
      <div className="h-64 w-full">
        <img
          className="object-cover object-center w-full h-full"
          src="https://globalnews.ca/wp-content/uploads/2013/11/ryangosling.jpg?quality=65&strip=all"
          alt="Card image"
        />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h5 className="mb-1 text-2xl font-bold tracking-tight text-gray-900">
          Sreehari J
        </h5>
        <p className="mb-3 text-sm text-gray-500 italic">MIT, USA</p>
        <p className="mb-3 font-normal text-gray-700">
          SpectralFormer: Rethinking Hyperspectral Image Classification With Transformers.
        </p>

       
        <div className="mt-auto">
          <a
  href="#"
  className="inline-flex items-center px-4 py-2 text-sm font-medium text-center border border-red-700 bg-white text-red-700 shadow hover:bg-red-700 hover:text-white rounded-md transition-colors duration-200"
>
        Remove
</a>

        <a
  href="#"
  className="inline-flex items-center px-4 py-2 ms-2 text-sm font-medium text-center border border-green-700 bg-white text-green-700 shadow hover:bg-green-700 hover:text-white rounded-md transition-colors duration-200"
>
        Upgrade
</a>

          <p className="font-normal text-gray-700 mt-3 mb-3">
            MORE FROM Sreehari J
          </p>
        </div>
      </div>
    </div>

    
    <div className="max-w-sm w-full bg-white border border-gray-200 rounded-lg shadow overflow-hidden flex flex-col h-full">
      <div className="h-64 w-full">
        <img
          className="object-cover object-center w-full h-full"
          src="https://globalnews.ca/wp-content/uploads/2013/11/ryangosling.jpg?quality=65&strip=all"
          alt="Card image"
        />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h5 className="mb-1 text-2xl font-bold tracking-tight text-gray-900">
          Viswam N. Vishnu.
        </h5>
        <p className="mb-3 text-sm text-gray-500 italic">MIT, USA</p>
        <p className="mb-3 font-normal text-gray-700">
          Quantum Internet Addressing.
        </p>

        <div className="mt-auto">
          <a
  href="#"
  className="inline-flex items-center px-4 py-2 text-sm font-medium text-center border border-red-700 bg-white text-red-700 shadow hover:bg-red-700 hover:text-white rounded-md transition-colors duration-200"
>
        Remove
</a>

        <a
  href="#"
  className="inline-flex items-center px-4 py-2 ms-2 text-sm font-medium text-center border border-green-700 bg-white text-green-700 shadow hover:bg-green-700 hover:text-white rounded-md transition-colors duration-200"
>
        Upgrade
</a>
          <p className="font-normal text-gray-700 mt-3 mb-3">
            MORE FROM Viswam N. Vishnu.
          </p>
        </div>
      </div>
    </div>

    
    <div className="max-w-sm w-full bg-white border border-gray-200 rounded-lg shadow overflow-hidden flex flex-col h-full">
      <div className="h-64 w-full">
        <img
          className="object-cover object-center w-full h-full"
          src="https://globalnews.ca/wp-content/uploads/2013/11/ryangosling.jpg?quality=65&strip=all"
          alt="Card image"
        />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h5 className="mb-1 text-2xl font-bold tracking-tight text-gray-900">
          Sidharth G. K.
        </h5>
        <p className="mb-3 text-sm text-gray-500 italic">Stanford University, USA</p>
        <p className="mb-3 font-normal text-gray-700">
          Generative Causality-driven Network for Graph Multi-task Learning
        </p>

        <div className="mt-auto">
          <a
  href="#"
  className="inline-flex items-center px-4 py-2 text-sm font-medium text-center border border-red-700 bg-white text-red-700 shadow hover:bg-red-700 hover:text-white rounded-md transition-colors duration-200"
>
        Remove
</a>

        <a
  href="#"
  className="inline-flex items-center px-4 py-2 ms-2 text-sm font-medium text-center border border-green-700 bg-white text-green-700 shadow hover:bg-green-700 hover:text-white rounded-md transition-colors duration-200"
>
        Upgrade
</a>
          <p className="font-normal text-gray-700 mt-3 mb-3">
            MORE FROM Sidharth G. K.
          </p>
        </div>
      </div>
    </div>

    <div className="max-w-sm w-full bg-white border border-gray-200 rounded-lg shadow overflow-hidden flex flex-col h-full">
      <div className="h-64 w-full">
        <img
          className="object-cover object-center w-full h-full"
          src="https://globalnews.ca/wp-content/uploads/2013/11/ryangosling.jpg?quality=65&strip=all"
          alt="Card image"
        />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h5 className="mb-1 text-2xl font-bold tracking-tight text-gray-900">
          Sruthy Shibu
        </h5>
        <p className="mb-3 text-sm text-gray-500 italic">SNU, South Korea</p>
        <p className="mb-3 font-normal text-gray-700">
          SpectralFormer: Rethinking Hyperspectral Image Classification With Transformers.
        </p>

        <div className="mt-auto">
          <a
  href="#"
  className="inline-flex items-center px-4 py-2 text-sm font-medium text-center border border-red-700 bg-white text-red-700 shadow hover:bg-red-700 hover:text-white rounded-md transition-colors duration-200"
>
        Remove
</a>

        <a
  href="#"
  className="inline-flex items-center px-4 py-2 ms-2 text-sm font-medium text-center border border-green-700 bg-white text-green-700 shadow hover:bg-green-700 hover:text-white rounded-md transition-colors duration-200"
>
        Upgrade
</a>

          <p className="font-normal text-gray-700 mt-3 mb-3">
            MORE FROM Sruthy Shibu
          </p>
        </div>
      </div>
    </div>
  </div>
        </div>
      )}
    </div>
  </div>
)}


      </div>

      <Footer />
    </>
  );
};

export default Profile;


