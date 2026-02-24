require('dotenv').config();
const app = require('./src/app');
const { sequelize } = require('./src/models');
const seedDatabase = require('./src/utils/seed');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected');

        await sequelize.sync({ alter: true });
        console.log('Database connect with postgres');

        app.listen(PORT, () => {
            console.log(`🔥🔥🔥 Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start backend server', error);
        process.exit(1);
    }
};

startServer();
