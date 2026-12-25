import http from "http"
import express from "express";
import crypto from "crypto";
import mongoose from "mongoose";

import userRoutes from "./routes/user.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import productRoutes from "./routes/product.routes.js";
import { error } from "console";

// //* req handler
// const handler = (req, res) => {
//     if (req.url === "/" && req.method ==="GET") {
//         res.end("<h1>Home page</h1>");
//     }
// };

//* express app
const app = express();


//* create http server
//const server = http.createServer(handler);
const server = http.createServer(app);

//* connect database
mongoose.connect("mongodb://localhost:27017/team_21")
.then(() => {
    console.log("database connected");
})
.catch((error) =>{
    console.log("database connect error");
    console.log(error);

});

//! express routing
//req -> get /users
// app.method(path, handler)
//req -> post / users
// app.method(path, handler)

// Middleware
app.use(express.json()); // req.body = {}


app.get("/",(req, res) => {
    res.send({
        message: "server is up & running",
    });
});



//* using user routes
app.use("/user", userRoutes);

//* using category  routes
app.use("/categories", categoryRoutes);

//* using product routes
app.use("/products", productRoutes)

//* listen on port: 8080
server.listen(8080,() => {
    console.log("server is running at http://localhost:8080");
    console.log("press ctrl+c to close server")
})

//! req object

// req.path -> request route
// req.originalUrl -> complete url path + query params
//req.method

//htt://localhost:8080/user/active
// r

