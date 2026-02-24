const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Role = sequelize.define('Role', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
        type: DataTypes.ENUM('MANAGER', 'SUPPORT', 'USER'),
        allowNull: false,
    },
}, {
    tableName: 'roles',
    timestamps: false,
    indexes: [
        {
            unique: true,
            fields: ['name'],
        },
    ],
});

module.exports = Role;
