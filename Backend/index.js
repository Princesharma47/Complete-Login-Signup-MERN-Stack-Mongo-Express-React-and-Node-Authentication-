const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
const authRouter = require("./Routes/AuthRouter");  
const productRouter = require("./Routes/ProductRouter");
const dbConnect = require("./Models/db");

require('dotenv').config(); 
require('./Models/db');


const PORT = process.env.PORT || 8080;  

app.get("/ping", (req, res) => {
    res.send("pong");
});     

app.use(bodyParser.json());
app.use(cors());    
app.use("/api/auth", require("./Routes/AuthRouter")); 
app.use("/products",require("./Routes/ProductRouter"));



app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
    dbConnect()
});