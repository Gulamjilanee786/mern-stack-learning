//! http
import http from "http";

// url & method
// PUT -> update
// DELETE -> delete



//* creating http server
const server = http.createServer((req, res)=> {
    if (req.url == "/favicon.icon") {
        res.end();
        return;
    }
    if (req.url === "/" && req.method ==GET) {
        res.end("<h1>Hello from server</h1>")
    } else if (req.url === "/users") {
        //res.end("<h1>All users List page")
        

    } else if (req.method == "POST") {
        res.end("<h1> User create page/<h1>")
    }

    else if (req.url === "/products"){
    if(req.method === "GET"){
        res.end("<h1>All product list page/<h1>")
    } 
   } else {
    res.end("<h1>page not found/<h1>");
   }
});


// protocol://hostName:portNumber
//* listen on port 8080
server.listen(8080, () => {
    console.log("server is running http://localhost:8080");

});