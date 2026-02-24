const { error } = require('../utils/response');

const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return error(res, 'Authentication required.', 401);
        }

        if (!roles.includes(req.user.role)) {
            return error(res, `Required roles are : ${roles.join(' or ')}.`, 403);
        }

        next();
    };
};

module.exports = authorize;
