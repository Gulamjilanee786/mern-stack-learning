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

//* error handler
// app.use(errorHandler);
//! req object
// req.path -> request route
// req.originalUrl -> complete url path + query params
// req.method

// http://localhost:8080/users/active?name=john&page=1&limit=2
//* req.query => object ->{}
//  req.query = {name:"john",page:1 , limit:2}

//* req.params
// object => route parameter

// /users getAll
// get one user by id
// /users/userID
// 1-10

// users/1 -> find user by id() ->
// /users/2
// /users/3
// app.get('/users/:param_name')
// app.get('/users/:id')
// users/1 ->{id:1}
// /users/2 -> {id:2}
// /users/3 -> {id:3}  => req.params.id

// /products/:productId/:categoryId/

// req.params =>{productId:'',categoryId:''}

//? req.body

//* REST API
//? API : application programming interface

//? REST : Representational state transfer
//* is an architectural style used to design network based applications.

//REST api  & RESTful api

//* Constraints
//* 1. Client-server Architecture
//* 2. Statelessness
//* 3. Cacheability
///  -> Cache-control: public; max-age:3600
//* 4. uniform interface
// -> Resource should be accessed through a consistent interface.
//? post -> /user  => update
//? get /getAllUser -> get all
//? post /createUser -> get all

//? POST    /users
//? GET     /users
//? GET     /users/12

//* consistent response format -> json  ->
{
  message: "";
  data: "";
  status: "";
}

// meaningful response status code
// 100-199
// 200-299 ->
// 200
// 201
// 300-399
// 400-499
// 400
// 401
// 403
// 404
// 500-599
// 500
// 501

//todo: Resource
//todo: endpoint

//* Database
// SQL;
// NoSQL;

//  SQL             NoSQL
//  Database        Database
//  Table            Collection
//  Column           field
//  row              document

//* middleware
// Middleware functions are functions that have access to:
//? 1. The request object (req)
//? 2. The response object (res)
//? 3. The next  function

//* Middleware functions can perform the following tasks:
//? 1. Execute any code.
//? 2. Modify the request and response objects.
//? 3. End the request-response cycle.
//? 4. Pass control to the next middleware function.

//

//* req -> mid -> controller -> response

// midAuth(req,res,next){}
//* req -> midAuth -> createProduct  -> response
//* req -> midAuth -> updateProduct  -> response

// req -> mid1 -> mid2 -> mid3 -> midN  -> res

//* application level
//* route level

//todo: error handling

