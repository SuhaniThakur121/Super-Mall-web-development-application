const mongoose = require("mongoose");

const shopSchema = new mongoose.Schema({
  name: String,
  category: String,
  floor: String
});

module.exports = mongoose.model("SuperMallShop", shopSchema);
