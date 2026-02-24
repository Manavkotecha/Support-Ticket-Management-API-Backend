const express = require('express');
const { body } = require('express-validator');
const validate = require('../middlewares/validate');
const authenticate = require('../middlewares/auth');
const authorize = require('../middlewares/role');
const { createUser, listUsers } = require('../controllers/user.controller');

const router = express.Router();

router.use(authenticate, authorize('MANAGER'));

router.post('/',
    [
        body('name').notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Email is required'),
        body('password')
            .isLength({ min: 6 })
            .withMessage('Password must be at least 6 characters'),
        body('role')
            .isIn(['MANAGER', 'SUPPORT', 'USER'])
            .withMessage('Role options are :-  MANAGER, SUPPORT, or USER'),
    ],
    validate,
    createUser
);

router.get('/', listUsers);

module.exports = router;
