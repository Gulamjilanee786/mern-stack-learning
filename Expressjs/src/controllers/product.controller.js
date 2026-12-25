const product = [];

//! crud product
//! CRUD -> create: POST, read: GET, update: PUT/PATCH & delete: DELETE

//? read(GET)
export const getAll =  (req, res) => {
    res.json({
        message: "all products fetched",
        data: [],
    });
};

//? create(POST)
export const create = (req, res) => {
    res.json({
        message: "product created",
        data: {
            _id: 1,
            name: "laptop",
            price: 50000,
            category: "Electronics",
        },
    });
};

//? update(UPDATE)
 export const update = (req, res) => {
    res.json({
        message: "product updated",
        data: {
            _id: 1,
            name: "HP Laptop",
            price: 60000,
        },
    });
};

//? delete(DELETE)
 export const remove = (req, res) => {
    res.json({
        message: "product deleted",
        data: null,
    });
};