//* node js -> node js is a runtime environment for executing JavaScript code outside of a web browser. It allows developers to build server-side applications using JavaScript. Node.js uses an event-driven, non-blocking I/O model, making it efficient and suitable for building scalable network applications.

//* modules -> In Node.js, modules are reusable pieces of code that can be imported and used in different parts of an application. They help organize code into smaller, manageable units. Node.js has a built-in module system that allows developers to create their own modules or use third-party modules from the npm (Node Package Manager) registry.

// types of modules in node js
//? custom module
//* common js module



// const {sub, add, div} = require('./math.js');


// console.log(add(12, 3));  
// console.log(sub(12, 3));
// console.log(div(12, 3));

//* ESM ->
//? import/ export keyword
//* default import
//import addTwoNumbers from './math.js';
// console.log(addTwoNumbers(12, 3));

//* named import
//import { add, sub, div } from './math.js';
// console.log(add(12, 3));

//* named + default import
// import add, { sub, div } from './math.js';

//* named
// import { add, sub, div } from './math.js';



//? json -> js object notation -> json is a lightweight data interchange format that is easy for humans to read and write, and easy for machines to parse and generate. It is commonly used for transmitting data between a server and a web application as text. JSON is based on a subset of the JavaScript programming language, and it uses a simple syntax consisting of key-value pairs and arrays.

// object
// array
// number
// string
// boolean
// null

let user = {
    name: "John Doe",
    email: "john@gmail.com",
    password: "123456",
    address: undefined,
};

// JSON.stringify() -> converts a JavaScript object or value to a JSON string.
// const user_json = JSON.stringify(user);
// console.log(user_json);
// console.log(typeof user_json);

// JSON.parse() -> converts a JSON string to a JavaScript object or value.
// const user_obj = JSON.parse(user_json);
// console.log(user_obj);
// console.log(typeof user_obj);

//? json file -> json file is a file that contains data in JSON format. It is commonly used for configuration files, data storage, and data exchange between different systems. JSON files have a .json extension and can be easily read and written by both humans and machines.

//? npm -> npm (Node Package Manager) is a package manager for Node.js that allows developers to easily install, manage, and share reusable code packages (modules) with other developers. It provides a command-line interface (CLI) for managing dependencies, running scripts, and publishing packages to the npm registry. npm is an essential tool for Node.js development, as it simplifies the process of adding functionality to applications by leveraging existing open-source modules.

//* initialize nodejs projects
//! npm init -> creates a package.json file in the current directory, which contains metadata about the project, such as its name, version, dependencies, and scripts. It prompts the user for information about the project and generates the package.json file based on the provided input.

//! npm init -y -> creates a package.json file in the current directory with default values, without prompting the user for input. It is a quicker way to initialize a Node.js project when you don't need to customize the package.json file.

//* initialize packages // dependencies
//! npm init // npm init -y -> package.json

//* install packages // dependencies
//! npm install <package_name> -> //

// node server.js -> node server.js
//* run scripts
//! npm run <script_name> 

//* uninstall packages // dependencies
//! npm uninstall <package_name> 

//* install specific version of package
//! npm install <package_name>@<version>

//* install dev dependencies
//! npm i -D <package_name> -> // npm i --save-dev <package_name> -> //

// our project => express => other package => other packages

//* core modules
// path, fs: file system, os , crypto, ...., http:

import os from "os";

//console.log(os.cpus());
// console.log(os.hostname());
// console.log(os.machine());
// console.log(os.freemem());

import path, { isAbsolute } from "path";

//
// const dir = path.join("uploads", "../", "images", "profiles" )
// console.log(dir);

const dir = path.resolve("./math.js");

const abs = "\MERNBrodway\GIT\NodeJs\math.js";

//console.log(dir);
// console.log(path.isAbsolute(abs));
// console.log(path.isAbsolute("./math.js"))

// console.log(path.basename(abs));
// console.log(path.extname(abs));
// console.log(path.dirname(abs));

import crypto, { hash } from "crypto";

// crypto.hash = crypto.createHash("sha256").update("hello1234").digest("hex");
// crypto.hash1 = crypto.createHash("sha256").update("hello1234").digest("hex");
//console.log(hash);
//console.log(hash === hash1);

// console.log(crypto.randomUUID());
// console.log(crypto.randomInt(10));

//* file system

import fs, { readFile } from "fs";

//write
//fs.writeFileSync("file.txt", "write file sync");

fs.writeFile("test.txt", "test file content", (error) => {
    if(error){
        console.log(error);
        return;
    }
    console.log("write complete")
});

// read file
// fs.readFile("./math.js", "utf-8", (error, data)=> {
//     if (error) {
//         console.log(error)
//         return;
//     }
//     console.log("data")
// });

// console.log(fs.existsSync("./src"));
// console.log(fs.existsSync("./test.txt"));


fs.mkdir(".uploads/image", {recursive: true}, (error) =>{
    if(error) {
        console.log(error);
    }
});