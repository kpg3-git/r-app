const Recipe = require("../models/Recipe");

// CREATE - POST recipes.
exports.createRecipe = async (req, res) => {
  try {
    const { title, ingredients, steps, cookingTime } = req.body;

    // Basic validation
    if (!title || !ingredients) {
      return res.status(400).json({
        message: "Title and ingredients are required",
      });
    }

    const newRecipe = await Recipe.create({
      title,
      ingredients,
      steps,
      cookingTime,
    });

    res.status(201).json({
      message: "Recipe created successfully",
      data: newRecipe,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// (READ) - GET all recipes. 
exports.getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.status(200).json(recipes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// (READ) - GET recipe by ID.
exports.getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    res.status(200).json(recipe);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
};

// (UPDATE) PUT - full update of a recipe by ID.
exports.updateRecipe = async (req, res) => {
  try {
    const updatedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedRecipe) {
      return res.status(404).json({
        message: "Recipe not found",
      });
    }

    res.status(200).json({
      message: "Recipe updated successfully",
      data: updatedRecipe,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// (UPDATE) PATCH - partial update of a recipe by ID.
exports.patchRecipe = async (req, res) => {
  try {
    const updatedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    if (!updatedRecipe) {
      return res.status(404).json({
        message: "Recipe not found",
      });
    }

    res.status(200).json({
      message: "Recipe partially updated successfully",
      data: updatedRecipe,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// (DELETE) - DELETE recipe by ID
exports.deleteRecipe = async (req, res) => {
  try {
    const deletedRecipe = await Recipe.findByIdAndDelete(req.params.id);

    if (!deletedRecipe) {
      return res.status(404).json({
        message: "Recipe not found",
      });
    }

    res.status(200).json({
      message: "Recipe deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};