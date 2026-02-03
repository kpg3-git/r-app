const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema({
  title: String,
  ingredients: [String],
  steps: String,
  cookingTime: Number
});

module.exports = mongoose.model("Recipe", recipeSchema);
