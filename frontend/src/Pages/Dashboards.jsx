import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { SideBar } from "../Pages/SideBar";
import { TopBar } from "../Pages/TopBar";
import { CreateContext } from "../Context/CreateContext";
import { Slab } from "react-loading-indicators";

export const Dashboards = () => {

  // navigate page
   const navigate = useNavigate();

  // get context
   const {assetStore, setAssetStore, isLoading, setIsLoading} = useContext(CreateContext)
  

  const [stats, setStats] = useState({
    revenue: 45231,
    users: 12234,
    assets: 1234
  });

  // Active user
  const ActiveAssets = assetStore.filter((items) => {
    if(items.status === "Active"){
      return assetStore
    }
  })

  // InActive user
  const inActiveAssets = assetStore.filter((items) => {
    if(items.status === "InActive"){
      return assetStore
    }
  })



// total Asstes
  const totalAssets = assetStore.filter((items) => {
    if(items.status){
      return assetStore
    }
  })


  

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        revenue: ActiveAssets.length + Math.floor(Math.random() * 100),
        users: inActiveAssets.length + Math.floor(Math.random() * 100),
        assets: totalAssets.length + Math.floor(Math.random() * 100)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  //Move to page 
  const moveToAssetsPage = () => {
    setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        navigate('/task2')
      }, 1000);
  }
 
//show to table 3 object only display
  const firstThree = assetStore.slice(0,3)



  // Simple Circle Chart Component
  const CircleChart = ({ percentage, color, label, value }) => (
    <div className="flex flex-col items-center">
      <div className="relative w-20 h-20">
        <svg className="w-20 h-20 transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="40"
            cy="40"
            r="35"
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx="40"
            cy="40"
            r="35"
            stroke={color}
            strokeWidth="8"
            fill="none"
            strokeDasharray={`${percentage * 2.2} ${220 - percentage * 2.2}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-gray-700">{percentage}%</span>
        </div>
      </div>
      <p className="text-xs font-medium mt-2 text-gray-600">{label}</p>
      <p className="text-lg font-bold text-gray-800">{value}</p>
    </div>
  );


    

    if(isLoading === true){
        return(
            <div className="flex justify-center items-center mt-75 ">
                <Slab color="#fb0000" size="medium" text="Loading...!" textColor="" />
            </div>
        )
    }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <SideBar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* TopBar */}
        <TopBar />
        
        {/* Dashboard Content */}
        <main className="flex-1 p-6 bg-gray-100 overflow-auto">
          {/* Stats Cards with Circle Charts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-700">Active Assets</h3>
                <p className="text-2xl font-bold text-blue-600 mt-2">{stats.revenue.toLocaleString()}%</p>
                <p className="text-green-500 text-sm mt-1">+20% from last month</p>
              </div>
              <CircleChart 
                percentage={75} 
                color="#3b82f6" 
                label={`Online Active- ${ActiveAssets.length}` }
                value={`${(ActiveAssets.length * 100).toLocaleString()}%`}
              />
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-700">InActive Assets</h3>
                <p className="text-2xl font-bold text-green-600 mt-2">{stats.users.toLocaleString()}%</p>
                <p className="text-green-500 text-sm mt-1">+15% from last month</p>
              </div>
              <CircleChart 
                percentage={60} 
                color="#10b981" 
                label={`Ofline InActive- ${inActiveAssets.length}` }
                value={`${Math.round(inActiveAssets.length * 100).toLocaleString()}%`}
              />
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-700">Total Assets</h3>
                <p className="text-2xl font-bold text-purple-600 mt-2">{stats.assets.toLocaleString()}%</p>
                <p className="text-green-500 text-sm mt-1">+8% from last month</p>
              </div>
              <CircleChart 
                percentage={85} 
                color="#8b5cf6" 
                label={`Total Assets- ${totalAssets.length}` }
                value={`${Math.round(totalAssets.length * 100).toLocaleString()}%`}
              />
            </div>
          </div>

          {/* System Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">System Status</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Server Load</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '45%'}}></div>
                  </div>
                  <span className="text-sm text-gray-500">45%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Database</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{width: '72%'}}></div>
                  </div>
                  <span className="text-sm text-gray-500">72%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Storage</span>
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{width: '38%'}}></div>
                  </div>
                  <span className="text-sm text-gray-500">38%</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
                onClick={moveToAssetsPage}
                >
                  Add Assets
                </button>
                <button className="bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors"
                onClick={moveToAssetsPage}
                >
                  New Asset
                </button>
                <button className="bg-purple-500 text-white py-2 px-4 rounded-lg hover:bg-purple-600 transition-colors">
                  Generate Report
                </button>
                <button className="bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors">
                  Settings
                </button>
              </div>
            </div>
          </div>

          {/* Recent Activity Table */}
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-700">Recent Activity</h3>
              <span className="text-sm text-blue-500 cursor-pointer"
              onClick={moveToAssetsPage}
              >View All</span>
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
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {
                        firstThree.map((items, index) => (
                            <tr key={items._id} 
                            >
                                <td className="px-6 py-4 text-sm text-gray-600">{index + 1}</td>
                                <td className="px-6 py-4 text-sm text-gray-900">{items.name}</td>
                                <td className="px-6 py-4 text-sm text-gray-900">{items.category}</td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">{items.status}</span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-900">{items.date}</td> 
                            </tr>
                        ))
                    }
                </tbody>
                </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

