import express from "express";

import {
  getActive,
  create,
  getAll,
  remove,
  update,
} from "../controllers/category.controller.js";

// routing -> users

//* express router
const router = express.Router();

//? READ
router.get("/", getAll);

router.get("/active", getActive);


//? CREATE
router.post("/", create);


//? DELETE
router.delete("/", remove);


export default router;