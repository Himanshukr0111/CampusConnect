const mongoose = require("mongoose");

const stallSchema = new mongoose.Schema({
  name: String,
  location: String,
  rating: Number,
  foodItems: [String]
});

module.exports = mongoose.model("Stall", stallSchema);