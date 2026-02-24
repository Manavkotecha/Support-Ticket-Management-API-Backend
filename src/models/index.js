const sequelize = require('../config/database');
const Role = require('./Role');
const User = require('./User');
const Ticket = require('./Ticket');
const TicketComment = require('./TicketComment');
const TicketStatusLog = require('./TicketStatusLog');


Role.hasMany(User, { foreignKey: 'role_id', as: 'users' });
User.belongsTo(Role, { foreignKey: 'role_id', as: 'role' });

User.hasMany(Ticket, { foreignKey: 'created_by', as: 'createdTickets' });
Ticket.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

User.hasMany(Ticket, { foreignKey: 'assigned_to', as: 'asignedTickets' });
Ticket.belongsTo(User, { foreignKey: 'assigned_to', as: 'asign' });

Ticket.hasMany(TicketComment, { foreignKey: 'ticket_id', as: 'comments', onDelete: 'CASCADE' });
TicketComment.belongsTo(Ticket, { foreignKey: 'ticket_id', as: 'ticket' });

User.hasMany(TicketComment, { foreignKey: 'user_id', as: 'comments' });
TicketComment.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

Ticket.hasMany(TicketStatusLog, { foreignKey: 'ticket_id', as: 'statusLogs', onDelete: 'CASCADE' });
TicketStatusLog.belongsTo(Ticket, { foreignKey: 'ticket_id', as: 'ticket' });

User.hasMany(TicketStatusLog, { foreignKey: 'changed_by', as: 'statusChanges' });
TicketStatusLog.belongsTo(User, { foreignKey: 'changed_by', as: 'changedBy' });

module.exports = {
    sequelize,
    Role,
    User,
    Ticket,
    TicketComment,
    TicketStatusLog,
};
