const express = require('express');
const { body } = require('express-validator');
const validate = require('../middlewares/validate');
const authenticate = require('../middlewares/auth');
const { editComment, deleteComment } = require('../controllers/comment.controller');

const router = express.Router();

router.use(authenticate);

router.patch(
    '/:id',
    [
        body('comment').notEmpty().withMessage('Comment text is required.'),
    ],
    validate,
    editComment
);

router.delete(
    '/:id',
    deleteComment
);

module.exports = router;
