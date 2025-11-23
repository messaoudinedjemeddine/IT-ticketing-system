const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    const password = await bcrypt.hash('admin123', 10);

    const admin = await prisma.user.upsert({
        where: { id: 1 }, // Assuming ID 1 is fine, or we can search by name if unique. Schema doesn't have unique name.
        // Actually, schema doesn't have unique constraint on fullName. 
        // Let's just create one.
        update: {},
        create: {
            fullName: 'Admin',
            jobPosition: 'System Administrator',
            anyDeskId: '000 000 000',
            password,
            role: 'ADMIN',
        },
    });

    console.log({ admin });
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
