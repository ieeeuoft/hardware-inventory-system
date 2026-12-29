// from backend, run 
// npx prisma migrate deploy
// npx prisma generate
// npx prisma db seed 
// to add the categories to your db
// (will not override your current data)


'use strict';

const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

//ids are fixed so a category can be renamed here without creating a second one
//never change an existing id. for a new category, generate one with: node -p "crypto.randomUUID()"
const categories = [
    { id: '6cd8b8ce-76a7-42fa-a60e-06e98a197ff2', name: 'Sensors', colour: '#0f766e' },
    { id: 'e8930fad-6bfd-4a09-b4f2-fa09b58404f2', name: 'Microcontrollers', colour: '#b45309' },
];

async function main() {
    for (const category of categories) {
        await prisma.category.upsert({
            where: { id: category.id },
            update: { name: category.name, colour: category.colour },
            create: category,
        });
    }
    console.log(`Seeded ${categories.length} categories.`);
}

main()
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());