import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const CreateContext = createContext();


export const ProvidedContext = ({ children }) => {

    // handle top page
    const [handlePage, setHandlePage] =useState(false)

     //get to assets list
        const [assetStore, setAssetStore] = useState([])
        useEffect(() => {
    
            const getAssetsListFun = async() => {
                try {
                    const getList = await axios.get("http://localhost:5000/api/Asset/getAssetsList")
                    setAssetStore(getList.data)
                } catch (error) {
                    console.log(getList.data.error);
                }
            } 
            getAssetsListFun()
            
        },[assetStore])

        // Loading state
        const [isLoading, setIsLoading] = useState(false)

  return (
    <CreateContext.Provider value={{assetStore, setAssetStore, isLoading, setIsLoading, handlePage, setHandlePage}}>
      {children}
    </CreateContext.Provider>
  );
};
