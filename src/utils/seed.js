const bcrypt = require('bcrypt');
const { Role, User } = require('../models');

const seedDatabase = async () => {
    try {
        const roles = ['MANAGER', 'SUPPORT', 'USER'];
        for (const roleName of roles) {
            await Role.findOrCreate({
                where: { name: roleName },
                defaults: { name: roleName },
            });
        }

        const managerRole = await Role.findOne({ where: { name: 'MANAGER' } });
        const [adminUser, created] = await User.findOrCreate({
            where: { email: 'admin@example.com' },
            defaults: {
                name: 'Admin Manager',
                password: await bcrypt.hash('manager123', 10),
                role_id: managerRole.id,
            },
        });

        if (created) {
            console.log('Manager created');
        } else {
            console.log('Manager already exists');
        }
    } catch (err) {
        console.error(err);
    }
};

module.exports = seedDatabase;
