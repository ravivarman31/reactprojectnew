import { useState, useMemo, useContext } from "react";
import { SideBar } from "../Pages/SideBar";
import { TopBar } from "../Pages/TopBar";
import axios from "axios";
import Swal from 'sweetalert2';
import { Toaster, toast } from 'react-hot-toast';
import { Slab } from "react-loading-indicators";
import { CreateContext } from "../Context/CreateContext";

export const Task_2 = () => {

    //get to list contactStore
    const {assetStore, setAssetStore, isLoading, setIsLoading} = useContext(CreateContext)
   

    // filter to search
    const [search, setSearch] =useState("")
    const FilterAssets = useMemo(() => {
        if(!search) return assetStore;
        return assetStore.filter((items) => {
            return items.name.toLowerCase().includes(search.toLowerCase()) || items.category.toLowerCase().includes(search.toLowerCase());
        })
    },[search, assetStore])

    // Simple Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;
    
    const paginatedAssets = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return FilterAssets.slice(startIndex, startIndex + itemsPerPage);
    }, [FilterAssets, currentPage]);

    const totalPages = Math.ceil(FilterAssets.length / itemsPerPage);

    const nextPage = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const prevPage = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };


    // Assets input showing Toggle Fun btn
    const [inputToggleBtn, setInputTogleButton] = useState(false)
    const inputToggleFun = () => {
        setInputTogleButton(!inputToggleBtn)
    }


    // create useState 
    const [assetsInputs, setAssetsInputs] = useState({
        name:"",
        category:"",
        description:"",
        purchage_date:"",
        assigned_user:"",
        status:"",
        date:"",
    })
    // multy input handle fun
    const inputHandleFun = (e) => {
        const {name, value}= e.target
        setAssetsInputs({
            ...assetsInputs, [name] : value
        })

    }

    // form Submit function
    const assetsInputSubmit = async(e) => {
        e.preventDefault();
        
        try {

            if(edit) {
                const resUpdate= await axios.put(`http://localhost:5000/api/Asset/updateAssetsSeparateItems${edit}`, assetsInputs)
                if( resUpdate.data.message === "Successfully Updated"){
                    Swal.fire('Saved!',resUpdate.data.message , 'success');
                    setInputTogleButton(!inputToggleBtn)
                    setAssetsInputs({
                        name:"",
                        category:"",
                        status:"",
                        date:"",
                    })
                   
                   // toast.success(res.data.message)
                }
                else{
                    Swal.fire('Oops Error!',"Fill the All Details " , 'error');
                    // toast.error("Fill the All Details")
                        
                }
                setEdit(null)
                
                
            }else{
                const res= await axios.post("http://localhost:5000/api/Asset/AssetsList", assetsInputs)
                
                if(res.data.message === "Successfully Added"){
                    Swal.fire('Saved!',res.data.message , 'success');
                    setInputTogleButton(!inputToggleBtn)
                    setAssetsInputs({
                        name:"",
                        category:"",
                        status:"",
                        date:"",
                    })
                    setIsLoading(false)
                    // toast.success(res.data.message)
                }
                else{
                    Swal.fire('Error!',res.data.message , 'error');
                    // toast.error(res.data.message)
                    
                }
            }
            
        } catch (error) {
            console.log(res.data.error || "internal server error",error);
            
        }
    }
  

    // edit the assets items
    const [edit, setEdit] =useState(null);
    const editFunction = async(id) => {
        try {
            const resEdit = await axios.get(`http://localhost:5000/api/Asset/getAssetsSeparateItems${id}`)
            setAssetsInputs(resEdit.data)   
            setEdit(id)
            setInputTogleButton(!inputToggleBtn)
        } catch (error) {
            console.log(resEdit.data.error, error);
            
        } 
    }

    // delete the assets items
    const deleteFunction = async(id) => {
        try {
            const resDelete = await axios.delete(`http://localhost:5000/api/Asset/deleteAssetsSeparateItems${id}`)
            console.log(resDelete.data.message);
            
            if(resDelete.data.message === "Successfully Deleted"){
                    Swal.fire('Saved!',resDelete.data.message , 'success');
                   // toast.success(res.data.message)
                }
                else{
                    Swal.fire('Error!',"Does Not Delete" , 'error');
                    // toast.error("Does Not Delete")
                        
                }
        } catch (error) {
            console.log(resEdit.data.error, error);
            
        } 
        const filterdataDelete = assetStore.filter((items) => (items._id !== id))
        setAssetStore(filterdataDelete)
    }

     // task-3 show all details in popup
    const [popupTaggle, setPopupTagle] = useState(false)
    const [popupStore, setPopupStore] = useState("")
    const popupFunction= async(id) => {
        try {
            const respopup = await axios.get(`http://localhost:5000/api/Asset/getAssetsDetails${id}`)
            setPopupStore(respopup.data)
            setPopupTagle(!popupTaggle)
        } catch (error) {
            console.log(respopup.data.error, error);
            
        } 
    }


    //Loading methods
    if(isLoading === true) {
        return(
            <div className="flex justify-center items-center mt-75 ">
                <Slab color="#fb0000" size="medium" text="Loading...!" textColor="" />
            </div>
        )

    }

  return (
    <div className="flex h-screen bg-gray-100">
        <Toaster />
      {/* Sidebar */}
      <SideBar />
      <div className="flex-1 flex flex-col">
        {/* TopBar */}
        <TopBar />
        
        {/*Table*/}
        {popupTaggle === false &&  
        <main className="flex-1 p-6 bg-gray-100 overflow-X">

          {/* User Table */}
          {!inputToggleBtn ?
            <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-700">Asset Activity</h3>
                    <div className="flex items-center gap-4">
                    <span className="text-sm text-blue-500 cursor-pointer font-bold " 
                    onClick={inputToggleFun}
                    >Add Assets</span>
                    <input type="text"
                    onChange={(e) => {setSearch(e.target.value)}}
                    className="text-md cursor-pointer border-1 border-blue-400 rounded-md font-thin text-black  p-2 w-60 outline-none "
                    placeholder="Search Assets"
                    />
                    </div>
                </div>
            <div className=" rounded-lg">
                <table className="min-w-full">
                <thead className="bg-gray-200">
                    <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {
                        paginatedAssets.map((items, index) => (
                            <tr key={items._id} 
                            onClick={() => {popupFunction(items._id)}}
                            >
                                <td className="px-6 py-4 text-sm text-gray-600">{(currentPage - 1) * itemsPerPage + index + 1}</td>
                                <td className="px-6 py-4 text-sm text-gray-900">{items.name}</td>
                                <td className="px-6 py-4 text-sm text-gray-900">{items.category}</td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">{items.status}</span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-900">{items.date}</td>
                                <td className="px-6 py-4 text-sm text-gray-900">
                                    <div className="flex space-x-2">
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                editFunction(items._id);
                                            }}
                                            className="text-blue-600 hover:text-blue-800"
                                            title="Edit"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                                            </svg>
                                        </button>
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                deleteFunction(items._id);
                                            }}
                                            className="text-red-600 hover:text-red-800"
                                            title="Delete"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
                </table>

                {/*  pagination */}
                {totalPages > 1 && (
                    <div className="flex justify-between items-center mt-4 px-4">
                        <button 
                            onClick={prevPage}
                            disabled={currentPage === 1}
                            className={`px-4 py-2 rounded ${currentPage === 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
                        >
                            Previous
                        </button>
                        
                        <span className="text-sm text-gray-700">
                            Page {currentPage} of {totalPages}
                        </span>
                        
                        <button 
                            onClick={nextPage}
                            disabled={currentPage === totalPages}
                            className={`px-4 py-2 rounded ${currentPage === totalPages ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
            </div>:

            // Asstets Details
            <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex justify-between items-center mb-5 md:mb-10">
                    <h3 className="text-lg font-semibold text-gray-700 ">Asset Details</h3>
    
                </div>

                <div className=" flex items-center justify-center">
                    <div>
                        {/* <h3 className="text-lg font-semibold text-gray-700">Fill Items</h3> */}
                        <form action="" 
                        className="w-90 md:w-auto h-auto  bg-gray-100 p-8 md:p-10 shadow-md rounded-md"
                        onSubmit={assetsInputSubmit}>

                            <div className="flex justify-center">
                                 <h1 className="text-2xl font-bold text-blue-400 border-b-4 px-5 m-6">Details</h1>
                            </div>
                            {/* Name */}
                            <div className="flex gap-2 items-center mb-5" >
                                <label htmlFor=""className="text-md font-semibold text-gray-700">Name:</label>
                                <input type="text" 
                                    className="text-md cursor-pointer border-1 border-blue-400 rounded-md text-black  p-2 w-60 md:w-110 ml-10 md:ml-15 outline-none "
                                    placeholder="Search Assets"
                                    name="name"
                                    value={assetsInputs.name}
                                    onChange={inputHandleFun}

                                />
                            </div>

                            {/* Category */}
                            <div className="flex gap-2 items-center mb-5" >
                                <label htmlFor=""className="text-md font-semibold text-gray-700">Category:</label>
                                <input type="text" 
                                    className="text-md cursor-pointer border-1 border-blue-400 rounded-md  text-black  p-2 w-60 md:w-110 ml-4 md:ml-9.5 outline-none "
                                    placeholder="Search Assets"
                                    name="category"
                                    value={assetsInputs.category}
                                    onChange={inputHandleFun}
                                />
                            </div>

                            {/* Description */}
                            {edit === null && <div className="flex gap-2 items-center mb-5" >
                                <label htmlFor=""className="text-md font-semibold text-gray-700">Description:</label>
                                <input type="text" 
                                    className="text-md cursor-pointer border-1 border-blue-400 rounded-md  text-black  p-2 w-60 md:w-110 ml-0 md:ml-5.5 outline-none "
                                    placeholder="Search Assets"
                                    name="description"
                                    value={assetsInputs.description}
                                    onChange={inputHandleFun}
                                />
                            </div>}

                            {/* Purchage_date */}
                           { edit === null && <div className="flex gap-2 items-center mb-5" >
                                <label htmlFor=""className="text-md font-semibold text-gray-700">Purchage Date:</label>
                                <input type="date" 
                                    className="text-md cursor-pointer border-1 border-blue-400 rounded-md  text-black  p-2 w-60 md:w-110  outline-none "
                                    placeholder="Search Assets"
                                    name="purchage_date"
                                    value={assetsInputs.purchage_date}
                                    onChange={inputHandleFun}
                                />
                            </div>}

                            {/* Assigned_user */}
                            {edit === null && <div className="flex gap-2 items-center mb-5" >
                                <label htmlFor=""className="text-md font-semibold text-gray-700">Assigned User:</label>
                                <input type="text" 
                                    className="text-md cursor-pointer border-1 border-blue-400 rounded-md  text-black  p-2 w-60 md:w-110  outline-none "
                                    placeholder="Search Assets"
                                    name="assigned_user"
                                    value={assetsInputs.assigned_user}
                                    onChange={inputHandleFun}
                                />
                            </div> }

                            {/* Status */}
                            <div className="flex gap-2 items-center mb-5" >
                                <label htmlFor=""className="text-md font-semibold text-gray-700">Status:</label>
                                <select
                                className="text-md cursor-pointer border-1 border-blue-400 rounded-md text-black  p-2 w-60 md:w-110 ml-10 md:ml-15 outline-none "
                                name="status"
                                value={assetsInputs.status}
                                onChange={inputHandleFun}
                                >
                                    <option >Select</option>
                                    <option value="Active">Active</option>
                                    <option value="InActive">InActive</option>
                                </select>

                            </div>

                            {/* Date */}
                            <div className="flex gap-2 items-center mb-5" >
                                <label htmlFor=""className="text-md font-semibold text-gray-700">Date:</label>
                                <input type="date" 
                                    className="text-md cursor-pointer border-1 border-blue-400 rounded-md text-black  p-2 w-60 md:w-110 ml-12 md:ml-18 outline-none "
                                    placeholder="Search Assets"
                                    name="date"
                                    value={assetsInputs.date}
                                    onChange={inputHandleFun}
                                />
                            </div>

                            <div className="flex justify-center">
                                <button className="text-md text-blue-600 font-bold border-2 px-10 py-2 rounded-md hover:text-white hover:bg-blue-600">{edit === null ? "Submit" : "Update"}</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

          }

        </main>}
          <div className="flex-1 pl-5 pt-5 bg-gray-100 overflow-auto">
            {popupTaggle === true && 
            <div className=" md:flex md:justify-center z_index">
                <div className=" w-[95%] md:[70%] h-auto md:h-130 rounded-lg shadow-md shadow-blue-700 bg_background p-3 ">
                    <div className="flex justify-center">
                        <h1 className="text-3xl font-bold border-b-3 px-3 m-6 text-white">Assets Details</h1>
                    </div>

                    <div className=" flex flex-col md:flex-row p-3 md:justify-evenly mt-4 md:mt-7">
                        <div className="">
                            <div className="flex gap-5 mb-3 md:mb-5">
                                <h3 className="text-md md:text-md xl:text-xl font-bold text-white/70">ID:</h3>
                                <p className="text-md md:text-md xl:text-xl font-bold text-white/70">{popupStore._id}</p>
                            </div>

                            <div className="flex gap-5 mb-3 md:mb-5">
                                <h3 className="text-md md:text-md xl:text-xl font-bold text-white/70">Name:</h3>
                                <p className="text-md md:text-md xl:text-xl font-bold text-white/70">{popupStore.name}</p>
                            </div>

                            <div className="flex gap-5 mb-3 md:mb-5">
                                <h3 className="text-md md:text-md xl:text-xl font-bold text-white/70">Category:</h3>
                                <p className="text-md md:text-md xl:text-xl font-bold text-white/70">{popupStore.category}</p>
                            </div>

                            <div className="flex gap-5 mb-3 md:mb-5">
                                <h3 className="text-md md:text-md xl:text-xl font-bold text-white/70">Description:</h3>
                                <p className="text-md md:text-md xl:text-xl font-bold text-white/70">{popupStore.description}</p>
                            </div>

                        </div>

                        <div className="">
                            <div className="flex gap-5 mb-3 md:mb-5">
                                <h3 className="text-md md:text-md xl:text-xl font-bold text-white/70">Assigned User:</h3>
                                <p className="text-md md:text-md xl:text-xl font-bold text-white/70">{popupStore.assigned_user}</p>
                            </div>
                            <div className="flex gap-5 mb-3 md:mb-5">
                                <h3 className="text-md md:text-md xl:text-xl font-bold text-white/70">Purchage Date:</h3>
                                <p className="text-md md:text-md xl:text-xl font-bold text-white/70">{popupStore.purchage_date}</p>
                            </div>

                            <div className="flex gap-5 mb-3 md:mb-5">
                                <h3 className="text-md md:text-md xl:text-xl font-bold text-white/70">Status:</h3>
                                <p className="text-md md:text-md xl:text-xl  font-bold text-white/70">{popupStore.status}</p>
                            </div>

                            <div className="flex gap-5 mb-3 md:mb-5">
                                <h3 className="text-md md:text-md xl:text-xl font-bold text-white/70">Date:</h3>
                                <p className="text-md md:text-md xl:text-xl font-bold text-white/70">{popupStore.date}</p>
                            </div>

                        </div>

                    </div>
                    <div className="flex justify-center">
                        <button 
                        onClick={() => {setPopupTagle(!popupTaggle)}}
                        className="text-md md:text-md xl:text-xl font-bold text-red-600 hover:text-red-400 cursor-pointer m-5 md:m-10 xl:m-15" >Close</button>
                    </div>
                </div>
            </div>}
          </div>
      </div>
    </div>
  );
};