import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function GET() {
    try {
        const categories = await prisma.category.findMany({
            orderBy: {
                createdAt: 'desc'
            }
        })
        return NextResponse.json(categories)
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name, slug, description } = body

        const category = await prisma.category.create({
            data: {
                name,
                slug,
                description
            }
        })

        return NextResponse.json(category)
    } catch (error) {
        return NextResponse.json({ error: "Failed to create category" }, { status: 500 })
    }
}
