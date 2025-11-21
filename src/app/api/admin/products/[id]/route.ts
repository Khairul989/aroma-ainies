import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
        const product = await prisma.product.findUnique({
            where: { id },
            include: {
                category: true,
                images: true
            }
        })

        if (!product) {
            return NextResponse.json({ error: "Product not found" }, { status: 404 })
        }

        return NextResponse.json(product)
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 })
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
        const body = await request.json()
        const { name, slug, description, basePrice, status, categoryId, images, isFeatured } = body

        // Transaction to update product and handle images
        const product = await prisma.$transaction(async (tx) => {
            // Update basic info
            const updatedProduct = await tx.product.update({
                where: { id },
                data: {
                    name,
                    slug,
                    description,
                    basePrice,
                    status,
                    categoryId,
                    isFeatured: isFeatured || false,
                }
            })

            // Handle images: Delete existing and create new ones (simplest approach for now)
            // In a real app, you might want to be smarter about this to preserve IDs or sort order
            await tx.productImage.deleteMany({
                where: { productId: id }
            })

            if (images && images.length > 0) {
                await tx.productImage.createMany({
                    data: images.map((url: string) => ({
                        productId: id,
                        url
                    }))
                })
            }

            return updatedProduct
        })

        return NextResponse.json(product)
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Failed to update product" }, { status: 500 })
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
        await prisma.product.delete({
            where: { id }
        })

        return NextResponse.json({ message: "Product deleted" })
    } catch (error) {
        return NextResponse.json({ error: "Failed to delete product" }, { status: 500 })
    }
}
