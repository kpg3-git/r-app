// starts the server on a port

const connectDB = require("./config/db");
const app = require("./app");
const keys = require("./config/keys");

connectDB();

const PORT = keys.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
