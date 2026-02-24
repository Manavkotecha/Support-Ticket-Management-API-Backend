const express = require('express');
const { body } = require('express-validator');
const validate = require('../middlewares/validate');
const { login } = require('../controllers/auth.controller');

const router = express.Router();

router.post('/login',
    [
        body('email').isEmail().withMessage('Email is required.'),
        body('password').notEmpty().withMessage('Password is required.'),
    ],
    validate,
    login
);

module.exports = router;
