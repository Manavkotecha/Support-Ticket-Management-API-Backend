const express = require('express');
const { body } = require('express-validator');
const validate = require('../middlewares/validate');
const authenticate = require('../middlewares/auth');
const authorize = require('../middlewares/role');
const {
    createTicket,
    getTickets,
    assignTicket,
    deleteTicket,
} = require('../controllers/ticket.controller');
const { addComment, listComments } = require('../controllers/comment.controller');


const router = express.Router();

router.use(authenticate);

router.post('/',
    authorize('USER', 'MANAGER'),
    [
        body('title')
            .isLength({ min: 5 })
            .withMessage('Title must be at least 5 characters.'),
        body('description')
            .isLength({ min: 10 })
            .withMessage('Description must be at least 10 characters.'),
        body('priority')
            .optional()
            .isIn(['LOW', 'MEDIUM', 'HIGH'])
            .withMessage('Priority must be LOW, MEDIUM, or HIGH.'),
    ],
    validate,
    createTicket
);

router.get('/', getTickets);

router.patch(
    '/:id/assign',
    authorize('MANAGER', 'SUPPORT'),
    [
        body('userId').isInt().withMessage('userId must be an integer.'),
    ],
    validate,
    assignTicket
);

router.delete(
    '/:id',
    authorize('MANAGER'),
    validate,
    deleteTicket
);

router.post(
    '/:id/comments',
    [
        body('comment').notEmpty().withMessage('Comment text is required.'),
    ],
    validate,
    addComment
);

router.get(
    '/:id/comments',
    listComments
);

module.exports = router;
