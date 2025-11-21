
import express from "express"
import { newAssetsItems, getAssetsItems, getAssetSeparateItems, updateAssetSeparateItems, deleteAssetSeparateItems, getAssetDetails } from "../Controler/AssetsControler.js";



const authRoute = express.Router();
// new assets added
authRoute.post('/AssetsList', newAssetsItems)
// get to assets list
authRoute.get('/getAssetsList', getAssetsItems)
// get to assets separate items
authRoute.get('/getAssetsSeparateItems:id', getAssetSeparateItems)
// update to assets separate items
authRoute.put('/updateAssetsSeparateItems:id', updateAssetSeparateItems)
// update to assets separate items
authRoute.delete('/deleteAssetsSeparateItems:id', deleteAssetSeparateItems) 
// get to assets full deatils
authRoute.get('/getAssetsDetails:id', getAssetDetails) 








export default authRoute;
