const jwt = require('jsonwebtoken');
const { User, Role } = require('../models');
const { error } = require('../utils/response');

const authentication = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return error(res, 'Token is not place properly', 401);
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findByPk(decoded.id, {
            include: [{ model: Role, as: 'role' }],
        });

        if (!user) {
            return error(res, 'User not found.', 401);
        }

        req.user = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role.name,
            role_id: user.role_id,
        };

        next();
    } catch (err) {
        if (err.name === 'JWT') {
            return error(res, 'Invalid token', 401);
        }
       
        return error(res, 'Internal server error.', 500);
    }
};

module.exports = authentication;
