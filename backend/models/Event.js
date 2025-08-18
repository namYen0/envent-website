import { Sequelize } from "sequelize";
import sequelize from "../config/db.js";

const Event = sequelize.define("Event", {
    title: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    description: Sequelize.STRING,
    location: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    date: {
        type: Sequelize.DATE,
        allowNull: false,
    },
    max_participants: Sequelize.INTEGER,
}, {
    timestamps: true,
});

export default Event;