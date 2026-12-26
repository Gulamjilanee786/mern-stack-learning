import Product from "../models/product.model.js";

//! CRUD -> POST, GET, PUT/PATCH, DELETE

//* GET: All products
export const getAll = async (req, res) => {
  try {
    // Fetch all products from database
    const products = await Product.find({});

    res.status(200).json({
      message: "all products fetched",
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//* GET: Product by ID
export const getById = async (req, res) => {
  try {
    const { id } = req.params;

    // Find product using MongoDB ID
    const product = await Product.findById(id);

    if (!product) {
      throw new Error("product not found");
    }

    res.status(200).json({
      message: `product by id: ${id} fetched`,
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//* POST: Create product
export const create = async (req, res) => {
  try {
    const { name, price, category } = req.body;

    if (!name) {
      throw new Error("product name is required");
    }

    if (!price) {
      throw new Error("product price is required");
    }

    if (!category) {
      throw new Error("product category is required");
    }

    // Save new product in database
    const product = await Product.create({
      name,
      price,
      category,
    });

    res.status(201).json({
      message: "product created",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//* PUT/PATCH: Update product
export const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, category } = req.body;

    // Find product by ID and update it
    const product = await Product.findByIdAndUpdate(
      id,
      {
        name,
        price,
        category,
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!product) {
      throw new Error("product not found");
    }

    res.status(200).json({
      message: `product id: ${id} updated`,
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//* DELETE: All products
export const remove = async (req, res) => {
  try {
    // Delete all products from database
    const result = await Product.deleteMany({});

    res.status(200).json({
      message: "products deleted",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//* DELETE: Product by ID
export const deleteById = async (req, res) => {
  try {
    const { id } = req.params;

    // Find product by ID and delete it
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      throw new Error("product not found");
    }

    res.status(200).json({
      message: `product id: ${id} deleted`,
      data: null,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};