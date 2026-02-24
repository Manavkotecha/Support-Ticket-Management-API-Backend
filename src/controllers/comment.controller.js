const { TicketComment, Ticket, User, Role } = require('../models');
const { success, error } = require('../utils/response');

const commentIncludes = [
    { model: User, as: 'user', attributes: { exclude: ['password'] }, include: [{ model: Role, as: 'role' }] },
];

const formatComment = (c) => {
    const jsonFormat = c.toJSON();
    return {
        id: jsonFormat.id, comment: jsonFormat.comment,
        user: jsonFormat.user ? { id: jsonFormat.user.id, name: jsonFormat.user.name, email: jsonFormat.user.email, role: jsonFormat.user.role, created_at: jsonFormat.user.created_at } : null,
        created_at: jsonFormat.created_at,
    };
};

const hasAccess = (ticket, user) => {
    if (user.role === 'MANAGER') return true;
    if (user.role === 'SUPPORT' && ticket.assigned_to === user.id) return true;
    if (user.role === 'USER' && ticket.created_by === user.id) return true;
    return false;
};

const addComment = async (req, res) => {
    try {
        const ticket = await Ticket.findByPk(req.params.id);
        if (!ticket) return error(res, 'Ticket not found.', 404);
        if (!hasAccess(ticket, req.user)) return error(res, 'Access denied', 403);

        const created = await TicketComment.create({ ticket_id: parseInt(req.params.id), user_id: req.user.id, comment: req.body.comment });
        const full = await TicketComment.findByPk(created.id, { include: commentIncludes });
        return success(res, 'Comment added', formatComment(full), 201);
    } catch (err) {
        return error(res, 'Internal server error', 500);
    }
};

const listComments = async (req, res) => {
    try {
        const ticket = await Ticket.findByPk(req.params.id);
        if (!ticket) return error(res, 'Ticket not found.', 404);
        if (!hasAccess(ticket, req.user)) return error(res, 'Access denied', 403);

        const comments = await TicketComment.findAll({ where: { ticket_id: parseInt(req.params.id) }, include: commentIncludes, order: [['created_at', 'ASC']] });
        return success(res, 'Comments geted', comments.map(formatComment));
    } catch (err) {
        return error(res, 'Internal server error', 500);
    }
};

const editComment = async (req, res) => {
    try {
        const existing = await TicketComment.findByPk(req.params.id, { include: commentIncludes });
        if (!existing) return error(res, 'Comment not found', 404);
        if (req.user.role !== 'MANAGER' && existing.user_id !== req.user.id) return error(res, 'Access denied', 403);

        existing.comment = req.body.comment;
        await existing.save();

        const updated = await TicketComment.findByPk(req.params.id, { include: commentIncludes });
        return success(res, 'Comment updated', formatComment(updated));
    } catch (err) {
        return error(res, 'Internal server error', 500);
    }
};

const deleteComment = async (req, res) => {
    try {
        const existing = await TicketComment.findByPk(req.params.id);
        if (!existing) return error(res, 'Comment not found.', 404);
        if (req.user.role !== 'MANAGER' && existing.user_id !== req.user.id) return error(res, 'Access denied', 403);

        await existing.destroy();
        return success(res, 'Comment deleted', null, 204);
    } catch (err) {
        return error(res, 'Internal server error', 500);
    }
};

module.exports = { addComment, listComments, editComment, deleteComment };
