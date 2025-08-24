import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Rating = sequelize.define("Rating", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 5,
    },
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: "Users", // table name (make sure matches your User model's tableName)
      key: "id",
    },
    onDelete: "CASCADE",
  },
  storeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: "Stores", // table name (make sure matches your Store model's tableName)
      key: "id",
    },
    onDelete: "CASCADE",
  },
});

export default Rating;










// import { DataTypes } from "sequelize";
// import sequelize from "../config/db.js";

// const Rating = sequelize.define("Rating", {
//   id: {
//     type: DataTypes.INTEGER,
//     primaryKey: true,
//     autoIncrement: true,
//   },
//   rating: {
//     type: DataTypes.INTEGER,
//     allowNull: false,
//     validate: {
//       min: 1,
//       max: 5,
//     },
//   },
// });

// export default Rating;