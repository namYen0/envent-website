import { Sequelize } from "sequelize";
import sequelize from "../config/db.js";

const User = sequelize.define("User", {
    username: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
    },
    password: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    role: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: "user",
    },
}, {
    timestamps: true,
});

export default User;