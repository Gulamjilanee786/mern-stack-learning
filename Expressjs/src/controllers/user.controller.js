import crypto from "crypto";

import User from "../models/user.model.js";

const users = [];

//! CRUD -> create: POST, read: GET, update: PUT/PATCH & delete: DELETE

//* users
//? read
export const getAll = async (req, res) => {
  try {
    const query = req.query;
    console.log(query);
    //* db op + filter
    const users = await User.find({});

    res.status(200).json({
      message: "all users fetched",
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//? read

export const getActive = (req, res) => {
  res.status(200).json({
    message: "all active user fetched",
    data: users,
  });
};

// getById
export const getById = async (req, res) => {
  try {
    // db query -> by
    const id = req.params.id;

    // filter users by id
    //const user = await User.findById(id);
    const user = await User.findOne(id);
    if (!user) {
      throw new Error("user not found");
    }
    res.status(200).json({
      message: `user by id: ${id} fetched`,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//? create
export const create = async (req, res) => {
  try {
    const { full_name, email, password, phone } = req.body; // {}
    // console.log(data);
    // const user = { ...data, _id: crypto.randomUUID() };
    // users.push(user);

    if (!full_name) {
      throw new Error("full name is required");
    }

    if (!email) {
      throw new Error("Email is required");
    }

    if (!password) {
      throw new Error("Password is required");
    }

    //* DB create op
    const user = await User.create({
      full_name: full_name,
      email,
      password,
      phone,
    });
    res.status(201).json({
      message: "user created",
      data: user,
    });
  } catch (error) {
    next({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//* update
export const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { full_name, email, password, phone } = req.body;

    const user = await User.findByIdAndUpdate(id, {
      full_name,
      email,
      password,
      phone,
    },
    {
      returnDocument: "after",

    },
  );
     if (!user) {
      throw new Error("user not found");
    }
    res.status(201).json({
      message: `users id:${id} update`,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//* delete
export const remove = (req, res) => {
  res.status(201).json({
    message: "user deleted",
    data: null,
  });
};

//* delete/id
export const deleteById = async (req, res) => {
  try {
    const { id } = req.params;

    // find by id and delete
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      throw new Error("user not found");
    }

    res.json(201).json({
      message: `user id: ${id} deleted`,
      data: null,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};
