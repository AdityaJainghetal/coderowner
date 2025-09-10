const mongoose = require("mongoose");

const ConfigurationSchema = new mongoose.Schema({
  configurationId: { type: String, required: true, unique: true },
  grid: { type: [[String]],required: true, default: [],trim:true },
  remark: { type: String, default: "" },
});

module.exports = mongoose.model("usermodel", ConfigurationSchema);
