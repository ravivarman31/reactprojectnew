import React, { useContext, useState } from "react";
import { CreateContext } from "../Context/CreateContext";



export const TopBar = () => {
  // get to context
  const {handlePage, setHandlePage} = useContext(CreateContext)

  


  return (
    <div className="bg-white shadow h-12 w-full transition-all duration-300">
      <h1 className="p-2 pl-8 text-lg font-bold text-blue-600">{handlePage === true? "Assets Table" : "Dashboard"}</h1>
    </div>
  );
};