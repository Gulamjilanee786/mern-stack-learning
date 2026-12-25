import express from "express";

import {
  getActive,
  create,
  getAll,
  getById,
  remove,
  update,
  deleteById,
} from "../controllers/user.controller.js";

// routing -> users

//* express router
const router = express.Router();

//? READ
router.get("/", getAll);

router.get("/active", getActive);

//? READ BY ID
router.get("/:id", getById);

//? CREATE
router.post("/", create);

//? UPDATE
router.put("/:id", update);

//? DELETE
router.delete("/", remove);

router.delete("/:id", deleteById);

export default router;