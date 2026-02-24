const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User, Role } = require('../models');
const { success, error } = require('../utils/response');

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({
            where: { email },
            include: [{ model: Role, as: 'role' }],
        });           

        if (!user) {
            return error(res, 'Invalid email or password.', 401);
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return error(res, 'Invalid email or password.', 401);
        }

        const token = jwt.sign(
            { id: user.id, role: user.role.name },
            process.env.JWT_SECRET,
            { expiresIn: '10h' }
        );

        return success(res, 'Login successful.', { token });
    } catch (err) {
        return error(res, 'Internal server error', 500);
    }
};

module.exports = { login };
