const categories = [];
//! crud category
//! CRUD -> create: POST, read: GET, update: PUT/PATCH & delete: DELETE

//? read(GET)
export const getAll = (req, res) => {
    res.json({
        message: "all categories fetched",
        data: categories,
    });
};

//? read

 export const getActive = (req, res) => {
    res.json({
        message: "all active user fetched",
        data: users,
    });
};

//? CREATE (POST)
 export const create = (req, res) => {
    res.json({
        message: "category created",
        data: {
            _id: 1,
            name: "electronic",
        },
    });
};

//? update (PUT)
 export const update = (req, res) => {
    res.json({
        message: "category updated",
        data: {
            _id: 1,
            name: "electronic",
        },
    });
};

//? delete (DELETE)
 export const remove = (req, res) => {
    res.json({
        message: "categories deleted",
        data:null,
    });
};