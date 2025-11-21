import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url)
        const categoryId = searchParams.get("categoryId")

        const where = categoryId ? { categoryId } : {}

        const products = await prisma.product.findMany({
            where,
            include: {
                category: true,
                images: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        })
        return NextResponse.json(products)
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name, slug, description, basePrice, status, categoryId, images, isFeatured } = body

        const product = await prisma.product.create({
            data: {
                name,
                slug,
                description,
                basePrice,
                status,
                categoryId,
                isFeatured: isFeatured || false,
                images: {
                    create: images?.map((url: string) => ({ url }))
                }
            },
            include: {
                images: true
            }
        })

        return NextResponse.json(product)
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Failed to create product" }, { status: 500 })
    }
}
