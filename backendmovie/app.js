// Entry - app.js
const express = require("express");
const app = express();
app.use(express.json()); // registering body parser middleware for json request
app.use(express.urlencoded({ extended: true })); // registering body parser middleware for html request
require("./config/dbConnect");


app.get("/", (req, res)=> res.send("Root Page"));
app.get("/about", (req, res)=> res.send("About Page"));
app.get("/headers", (req, res) => res.send(req.headers))
app.use("/api/movies", require("./routes/movieRoutes.js"))


app.listen(3000, ()=> console.log("Server running at port 3000"))  