// starts the server on a port

const app = require("./app");
const mongoose = require("mongoose");

const PORT = process.env.PORT || 5000;

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.error(err));

// Root test route
app.get("/", (req, res) => {
  res.send("Recipes API is running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
