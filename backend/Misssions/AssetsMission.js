import mongoose from "mongoose";

const assetsSchema = new mongoose.Schema({
  name: String,
  category: String,
  description: String,
  purchage_date: String,
  assigned_user: String,
  status: String,
  date: String,
});

export const storeAssetsItems = mongoose.model("AssetsTable", assetsSchema);

