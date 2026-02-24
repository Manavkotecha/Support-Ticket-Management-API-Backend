const { Ticket, User, Role } = require('../models');
const { success, error } = require('../utils/response');

const ticketIncludes = [
    { model: User, as: 'creator', attributes: { exclude: ['password'] }, include: [{ model: Role, as: 'role' }] },
    { model: User, as: 'asign', attributes: { exclude: ['password'] }, include: [{ model: Role, as: 'role' }] },
];

const formatTicket = (t) => {
    const jsonFormat = t.toJSON();
    const formatUser = (u) => u ? { id: u.id, name: u.name, email: u.email, role: u.role, created_at: u.created_at } : null;
    return {
        id: jsonFormat.id, title: jsonFormat.title, description: jsonFormat.description,
        status: jsonFormat.status, priority: jsonFormat.priority,
        created_by: formatUser(jsonFormat.creator),
        assigned_to: formatUser(jsonFormat.asign),
        created_at: jsonFormat.created_at,
    };
};

const createTicket = async (req, res) => {
    try {
        const { title, description, priority } = req.body;
        const ticket = await Ticket.create({ title, description, priority: priority || 'MEDIUM', created_by: req.user.id });
        const full = await Ticket.findByPk(ticket.id, { include: ticketIncludes });
        return success(res, 'Ticket created', formatTicket(full), 201);
    } catch (err) {
        return error(res, 'Internal server error.', 500);
    }
};

const getTickets = async (req, res) => {
    try {
        let where = {};
        if (req.user.role === 'USER') where = { created_by: req.user.id };
        else if (req.user.role === 'SUPPORT') where = { assigned_to: req.user.id };

        const tickets = await Ticket.findAll({ where, include: ticketIncludes, order: [['created_at', 'DESC']] });
        return success(res, 'Tickets fetched', tickets.map(formatTicket));
    } catch (err) {
        return error(res, 'Internal server error.', 500);
    }
};

const assignTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findByPk(req.params.id);
        if (!ticket) return error(res, 'Ticket not found.', 404);

        const target = await User.findByPk(req.body.userId, { include: [{ model: Role, as: 'role' }] });
        if (!target) return error(res, 'User not found.', 404);
        if (target.role.name === 'USER') return error(res, 'Cannot assign ticket to USER role.');

        ticket.assigned_to = req.body.userId;
        await ticket.save();

        const updated = await Ticket.findByPk(req.params.id, { include: ticketIncludes });
        return success(res, 'Ticket assigned', formatTicket(updated));
    } catch (err) {
        return error(res, 'Internal server error.', 500);
    }
};

const deleteTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findByPk(req.params.id);
        if (!ticket) return error(res, 'Ticket not found.', 404);
        await ticket.destroy();
        return success(res, 'Ticket deleted', null, 204);
    } catch (err) {
        return error(res, 'Internal server error.', 500);
    }
};

module.exports = { createTicket, getTickets, assignTicket, deleteTicket };
