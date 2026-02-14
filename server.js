const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/resources", require("./routes/resourceRoutes"));
app.use("/api/requests", require("./routes/requestRoutes"));

app.get("/",(req,res)=>{
    res.send('you are on the root folder');
});

app.listen(5000, () =>{
  console.log("Server running on port 5000");
}
);
