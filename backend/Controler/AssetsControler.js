import { storeAssetsItems } from "../Misssions/AssetsMission.js";


export const newAssetsItems = async (req, res) => {
  console.log(req.body);
  try {
    const {name, category, status, date, description, purchage_date, assigned_user} =req.body;
    if(!name || !category || !status || !date || !description || !purchage_date || !assigned_user){
     return res.status(200).json({ message: "Fill the All Details" }); 
    }
    const storeAssets = new storeAssetsItems({name, category, status, date, description, purchage_date, assigned_user})
    await storeAssets.save();
    res.status(200).json({ message: "Successfully Added" });
} catch (error) {
    console.error(error);
    res.status(500).json({ error: "Cannot Add Assets", error});
}
};



// get all assets
export const getAssetsItems = async (req, res) => {
    
    try {
    const allProduct = await storeAssetsItems.find(); 
    res.status(200).json(allProduct); 
} catch (error) {
    console.error(error);
    res.status(500).json({ error: "Cannot Get Product", error});
}
};


//  get separate items 
export const getAssetSeparateItems = async(req, res) => {
    
    try {
        const { id } = req.params;
        const separateItemsId = await storeAssetsItems.findById(id)
        res.status(200).json(separateItemsId); 
    } catch (error) {
        res.status(500).json({ error: "Cannot Get Separate Items ", error});
        
    }
             
}


// update separate items 
export const updateAssetSeparateItems = async(req, res) => {
    
    try {
        const { id } = req.params;
        const {name, category, status, date} =req.body;
        const updateItems ={name, category, status, date}
        if(!name || !category || !status || !date){
            return res.status(200).json({ message: "Fill the All Details" }); 
        }
        const separateItemsId = await storeAssetsItems.findByIdAndUpdate(id, updateItems)
        res.status(200).json({message: "Successfully Updated"}); 
    } catch (error) {
        res.status(500).json({ error: "Cannot Update Assets ", error});
        
    }
             
}


// update separate items 
export const deleteAssetSeparateItems = async(req, res) => {
    
    try {
        const { id } = req.params;
        const separateItemsId = await storeAssetsItems.findByIdAndDelete(id)
        res.status(200).json({message: "Successfully Deleted"}); 
    } catch (error) {
        res.status(500).json({ error: "Cannot Delete Assets ", error});
        
    }
    
}

// get assets details
export const getAssetDetails = async(req, res) => {
    try {
        const { id } = req.params;
        const details = await storeAssetsItems.findById(id)
        res.status(200).json(details);
        
    } catch (error) {
        res.status(500).json({ error: "Cannot Get Assets Details ", error});
        
    }
  }
