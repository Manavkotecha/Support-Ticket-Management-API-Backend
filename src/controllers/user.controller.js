const bcrypt = require('bcrypt');
const { User, Role } = require('../models');
const { success, error } = require('../utils/response');

const addUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return error(res, 'Email was already exist');
        }

        const roleOther = await Role.findOne({ where: { name: role } });
        if (!roleOther) {
            return error(res, `Invalid role: ${role}`);
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role_id: roleOther.id,
        });

        const createdUser = await User.findByPk(user.id, {
            attributes: { exclude: ['password'] },
            include: [{ model: Role, as: 'role' }],
        });

        return success(res, 'User created successfully.', createdUser, 201);
    } catch (err) {
        return error(res, 'Internal server error.', 500);
    }
};

const getUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] },
            include: [{ model: Role, as: 'role' }],
        });

        return success(res, 'Users retrieved successfully.', users);
    } catch (err) {
        return error(res, 'Internal server error.', 500);
    }
};

module.exports = { addUser, getUsers };
