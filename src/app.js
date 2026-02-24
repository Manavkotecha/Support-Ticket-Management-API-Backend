const express = require('express');
const cors = require('cors');
const { error } = require('./utils/response');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const ticketRoutes = require('./routes/ticket.routes');
const commentRoutes = require('./routes/comment.routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/tickets', ticketRoutes);
app.use('/comments', commentRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'Ticket Management API',
        version: '1.0.0',
    });
});

app.use((req, res) => {
    return error(res, 'Route not found.', 404);
});

app.use((err, req, res, next) => {
    return error(res, 'Internal server error.', 500);
});

module.exports = app;
