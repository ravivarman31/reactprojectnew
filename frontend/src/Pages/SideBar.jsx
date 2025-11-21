import React, { useContext, useState } from "react";
import { Home, Users, SkipBack } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { CreateContext } from "../Context/CreateContext";

export const SideBar = () => {
  const navigate = useNavigate();
  // get to context
  const {handlePage, setHandlePage, isLoading, setIsLoading} = useContext(CreateContext)

  const [adjestWidth, setAdjectwidth] = useState(false);

  const adjestToggle = () => {
    setAdjectwidth(!adjestWidth);
  };


  const [topHeadding, setTopHeading] = useState({
    head1: "Dashboard",
    head2:"Assets Table"
  })

// cll bk funtion 
  const dashboard = () => {
  setIsLoading(true);
  setTimeout(() => {
    navigate("/");
    setIsLoading(false);
  }, 1000);
  setHandlePage(false);
};

const Assets = () => {
  setIsLoading(true);
  setTimeout(() => {
    navigate("/task2");
    setIsLoading(false);
  }, 1000);

  setHandlePage(true);
};


  return (
    <div>
      {adjestWidth ? 
        // Expanded Sidebar
        <aside className="bg-white shadow w-60 h-screen p-4 transition-all duration-300">
          <ul className="space-y-4">
            <li className="flex items-center justify-between text-blue-600 font-semibold">
              <div className="flex items-center gap-2" 
              onClick={dashboard}>
                <Home size={18} /> <span>{topHeadding.head1}</span>
              </div>
              <SkipBack
                size={18}
                className="cursor-pointer hover:text-gray-700 transform rotate-180"
                onClick={adjestToggle}
              />
            </li>
            <li className="flex items-center gap-2 text-gray-600 hover:text-blue-600 cursor-pointer"
            onClick={Assets}
            >
              <Users size={18} /> <span>{topHeadding.head2}</span>
            </li>
          </ul>
        </aside>
       : 
        // Collapsed Sidebar
        <aside className="bg-white shadow w-12 h-screen p-4 transition-all duration-300">
          <ul className="space-y-6">
            <li className="flex justify-center text-blue-600"      >
              <SkipBack
                size={18}
                className="cursor-pointer hover:text-gray-700"
                onClick={adjestToggle}
              />
            </li>
            <li className="flex justify-center text-gray-600 hover:text-blue-600 cursor-pointer"
            
            >
              <Home size={18} 
              onClick={dashboard}
              />
            </li>
            <li className="flex justify-center text-gray-600 hover:text-blue-600 cursor-pointer"
            
            >
              <Users size={18} 
              onClick={Assets}
              />
            </li>
          </ul>
        </aside>
      }
    </div>
  );
};