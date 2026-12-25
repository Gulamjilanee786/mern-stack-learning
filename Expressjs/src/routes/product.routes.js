import express from "express";

import {
  create,
  getAll,
  remove,
  update,
} from "../controllers/product.controller.js";

// routing -> users

//* express router
const router = express.Router();

//? READ
router.get("/", getAll);


//? CREATE
router.post("/", create);


//? DELETE
router.delete("/", remove);



export default router;