# Recipe App

1. This project is developed using **Node.js**, **Express.js**, and **MongoDB (Mongoose)**.  
2. It follows the **MVC (Model–View–Controller) architecture** and supports complete **CRUD operations**.
3. The API is tested and documented using **Postman**.

## About

1. This project is a Recipes app is developed as a backend application using Node.js, Express.js, and MongoDB. The main goal of this project is to understand and implement RESTful APIs using the MVC (Model–View–Controller) architecture.
2. The application allows users to perform CRUD operations such as creating, viewing, updating, and deleting recipes. Each recipe contains details like title, ingredients, preparation steps, and cooking time.
3. All API endpoints are tested and documented using Postman, with proper request and response examples. The project also includes basic validation and error handling to ensure reliable API behavior.

## Functionalities  (CRUD) and Postman documentation for each API Endpoint

Published Postman docs URL : 
https://documenter.getpostman.com/view/51980519/2sBXc7LPnt

- The following functionality is achieved.
  1. createRecipe: Creating a new recipe.By **PUSH** HTTP method.
  2. getAllRecipes: Retrieving all recipes.By **GET** HTTP method.
  3. getRecipeById: Retrieving a single recipe by ID. By **GET** HTTP method.
  4. updateRecipe: Updating a full recipe by ID. By **PUT** HTTP method.
  5. updatePartialRecipe : Updating recipe partially by ID. By **PATCH** HTTP method.
  6. deleteRecipe: Deleting a recipe by ID. By **DELETE** HTTP method.

## Tech Stack Used

- **Node.js**
- **Express.js**
- **Mongoose (MongoDB)**
- **Postman**

## Features

1. Followed the MVC pattern with separate folders for models, views, and controllers.
2. Completed implementation of the CRUD operations.
3. Fully functioned the integration with MongoDB using Mongoose.
4. Detailed documentation for each API endpoint in Postman Docs.
5. Included sample requests and responses for each operation.
6. Used proper error handling and validation.

## 📬 API Documentation (Postman)

All API endpoints for the Recipes API are fully documented using Postman and published publicly.

## Error Handling and Validation

- **400 Bad Request** – Missing or invalid input
- **404 Not Found** – Recipe not found
- **500 Internal Server Error** – Server issues

## API Testing & Documentation

- All APIs are tested using **Postman**
- Each endpoint is documented using **Postman Docs**
- Sample requests and responses are included inside Postman.

## API Screenshots (Postman)

### Create Recipe (POST)
![Create Recipe](./ss/createRecipe.png)

### Get All Recipes (GET)
![Get All Recipes](./ss/getAllRecipes.png)

### Get Recipe By ID (GET)
![Get Recipe By ID](./ss/getRecipeById.png)

### Fully Update Recipe By ID (PUT)
![Update Recipe PUT](./ss/updateRecipeById-Put.png)

### Partially Update Recipe By ID (PATCH)
![Update Recipe PATCH](./ss/updateRecipeById-Patch.png)

### Delete Recipe (DELETE)
![Delete Recipe](./ss/deleteRecipe.png)





