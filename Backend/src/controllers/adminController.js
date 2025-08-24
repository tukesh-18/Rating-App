import User from "../models/User.js";
// import Store from "../models/Store.js";
// import Rating from "../models/Rating.js";
import { Store, Rating } from "../models/index.js"; 
import { signup } from "./authController.js";
import { fn, col } from "sequelize";
// const dashboard = async (req, res) => {
//   try {
//     const totalUsers = await User.count();
//     const totalStores = await Store.count();
//     const totalRatings = await Rating.count();
//     res.json({ totalUsers, totalStores, totalRatings });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

const dashboard = async (req, res) => {
  try {
    const stores = await Store.findAll({
      attributes: [
        "id",
        "name",
        "address",
        // calculate average of Rating.rating
        [fn("AVG", col("ratings.rating")), "averageRating"],
      ],
      include: [
        {
          model: Rating,
          as: "ratings",
          attributes: [], // we don’t need raw rating values, only avg
        },
      ],
      group: ["Store.id"], // group by store
    });

    res.json(stores);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

const addUser = async (req, res) => {
  try {
    req.body.role = req.body.role || "user";
    return signup(req, res);
  } catch (error) {
    console.error("Error in addUser:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

const addStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;
    const store = await Store.create({ name, email, address, ownerId });
    res.status(201).json({ message: "Store added successfully", store });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getStores = async (req, res) => {
  try {
    const { name, email, address } = req.query;
    let where = {};
    if (name) where.name = name;
    if (email) where.email = email;
    if (address) where.address = address;

    const stores = await Store.findAll({
      where,
      include: [
        {
          model: Rating,
          as: "ratings", // ✅ matches Store.hasMany(Rating, as: "ratings")
          include: [
            {
              model: User,
              as: "user", // ✅ matches Rating.belongsTo(User, as: "user")
              attributes: ["id", "name", "email"],
            },
          ],
        },
        {
          model: User,
          as: "owner", // ✅ matches Store.belongsTo(User, as: "owner")
          attributes: ["id", "name", "email"],
        },
      ],
    });

    res.json(stores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



const getUsers = async (req, res) => {
  try {
    const { name, email, address, role } = req.query;
    let where = {};
    if (name) where.name = name;
    if (email) where.email = email;
    if (address) where.address = address;
    if (role) where.role = role;

    const users = await User.findAll({ where });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export { dashboard, addUser, addStore, getStores, getUsers };