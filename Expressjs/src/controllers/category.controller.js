import Category from "../models/category.model.js";

const categories = [];
//! crud category
//! CRUD -> create: POST, read: GET, update: PUT/PATCH & delete: DELETE
//* GET: All categories

//? read(GET)
export const getAll = async (req, res) => {
  try {
    // Fetch all categories from database
    const categories = await Category.find({});
    res.status(200).json({
      message: "all categories fetched",
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//* GET: Category by ID
export const getById = async (req, res) => {
try {
const { id } = req.params;

// Find category using MongoDB ID
const category = await Category.findById(id);

if (!category) {
  throw new Error("category not found");
}

res.status(200).json({
  message: `category by id: ${id} fetched`,
  data: category,
});

} catch (error) {
res.status(500).json({
message: error?.message ?? "something went wrong",
data: null,
});
}
};


//? read

export const getActive = async (req, res) => {
  try {
    res.status(200).json({
      message: "all active categories fetched",
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//* POST: Create category
export const create = async (req, res) => {
try {
const { name } = req.body;

if (!name) {
  throw new Error("category name is required");
}

// Save new category in database
const category = await Category.create({
  name,
});

res.status(201).json({
  message: "category created",
  data: category,
});

} catch (error) {
res.status(500).json({
message: error?.message ?? "something went wrong",
data: null,
});
}
};

//* PUT/PATCH: Update category
export const update = async (req, res) => {
try {
const { id } = req.params;
const { name } = req.body;

// Find category by ID and update it
const category = await Category.findByIdAndUpdate(
  id,
  { name },
  {
    returnDocument: "after",
    runValidators: true,
  }
);

if (!category) {
  throw new Error("category not found");
}

res.status(200).json({
  message: `category id: ${id} updated`,
  data: category,
});

} catch (error) {
res.status(500).json({
message: error?.message ?? "something went wrong",
data: null,
});
}
};

//* DELETE: All categories
export const remove = async (req, res) => {
try {
// Delete all categories from database
const result = await Category.deleteMany({});

res.status(200).json({
  message: "categories deleted",
  data: result,
});

} catch (error) {
res.status(500).json({
message: error?.message ?? "something went wrong",
data: null,
});
}
};

//* DELETE: Category by ID
export const deleteById = async (req, res) => {
try {
const { id } = req.params;

// Find category by ID and delete it
const category = await Category.findByIdAndDelete(id);

if (!category) {
  throw new Error("category not found");
}

res.status(200).json({
  message: `category id: ${id} deleted`,
  data: null,
});

} catch (error) {
res.status(500).json({
message: error?.message ?? "something went wrong",
data: null,
});
}
};