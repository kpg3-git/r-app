const express = require("express");
const router = express.Router();

const {
  createRecipe,
  getAllRecipes,
  getRecipeById,
  updateRecipe,
  patchRecipe,
  deleteRecipe
} = require("../controllers/recipeController");

// CREATE-POST recipe
router.post("/", createRecipe);

// READ-GET all recipes
router.get("/", getAllRecipes);

// READ-GET recipe by ID
router.get("/:id", getRecipeById);

// UPDATE-PUT recipe by ID
router.put("/:id", updateRecipe);

// UPDATE-PATCH recipe by ID
router.patch("/:id", patchRecipe);

// DELETE recipe by ID
router.delete("/:id", deleteRecipe);

module.exports = router;
