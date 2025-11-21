import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    const email = 'admin@example.com'
    const password = 'password123'
    const passwordHash = await bcrypt.hash(password, 10)

    const user = await prisma.user.upsert({
        where: { email },
        update: {},
        create: {
            email,
            passwordHash,
        },
    })

    console.log({ user })

    // Seed some default categories
    const categories = [
        { name: 'Roses', slug: 'roses', description: 'Beautiful rose bouquets' },
        { name: 'Mixed Flowers', slug: 'mixed-flowers', description: 'Colorful mixed flower arrangements' },
        { name: 'Seasonal', slug: 'seasonal', description: 'Seasonal flower collections' },
        { name: 'Special Occasions', slug: 'special-occasions', description: 'Perfect for celebrations' },
    ]

    for (const category of categories) {
        await prisma.category.upsert({
            where: { slug: category.slug },
            update: {},
            create: category,
        })
    }

    console.log('Seeded categories')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
