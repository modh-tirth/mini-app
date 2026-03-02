const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Deployed via Jenkins on EC2 🚀");
});

app.listen(3000, () => console.log("Server running"));
