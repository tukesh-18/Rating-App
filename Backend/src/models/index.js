import sequelize from "../config/db.js";
import User from "./User.js";
import Store from "./Store.js";
import Rating from "./Rating.js";

// ===============================
// Associations
// ===============================

// 1. User ↔ Store (Owner relationship)
User.hasMany(Store, { foreignKey: "ownerId", as: "stores" });
Store.belongsTo(User, { foreignKey: "ownerId", as: "owner" });

// 2. User ↔ Store (through Rating → Many-to-Many)
User.belongsToMany(Store, { through: Rating, foreignKey: "userId", as: "ratedStores" });
Store.belongsToMany(User, { through: Rating, foreignKey: "storeId", as: "raters" });

// 3. Rating ↔ User & Store (with explicit aliases)
Rating.belongsTo(User, { foreignKey: "userId", as: "user" });
Rating.belongsTo(Store, { foreignKey: "storeId", as: "store" });

// 4. Store ↔ Rating (reverse relation for eager loading)
Store.hasMany(Rating, { foreignKey: "storeId", as: "ratings" });
User.hasMany(Rating, { foreignKey: "userId", as: "userRatings" });

// ===============================
// Debug Associations
// ===============================
console.log("Store associations:", Object.keys(Store.associations));
console.log("User associations:", Object.keys(User.associations));
console.log("Rating associations:", Object.keys(Rating.associations));

export {
  sequelize,
  User,
  Store,
  Rating,
};





// import sequelize from "../config/db";
// import User from "./User";
// import Store from "./Store";
// import Rating from "./Rating";

// // Associations
// // Owner relationship
// User.hasMany(Store, { foreignKey: "ownerId", as: "stores" });
// Store.belongsTo(User, { foreignKey: "ownerId", as: "owner" });

// // Rating relationship
// User.belongsToMany(Store, { through: Rating, foreignKey: "userId", as: "ratedStores" });
// Store.belongsToMany(User, { through: Rating, foreignKey: "storeId", as: "raters" });

// Rating.belongsTo(User, { foreignKey: "userId", as: "user" });
// Rating.belongsTo(Store, { foreignKey: "storeId" });

// // After Editing Added 
// Store.hasMany(Rating, { foreignKey: "storeId", as: "ratings" });
// User.hasMany(Rating, { foreignKey: "userId", as: "userRatings" });

// console.log("Store associations:", Object.keys(Store.associations));
// console.log("User associations:", Object.keys(User.associations));
// console.log("Rating associations:", Object.keys(Rating.associations));


// export default {
//     sequelize,
//     User,
//     Store,
//     Rating,
// };
