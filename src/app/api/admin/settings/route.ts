import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function GET() {
    try {
        const settings = await prisma.setting.findMany()

        // Convert array of {key, value} to object {key: value}
        const settingsMap = settings.reduce((acc, setting) => {
            acc[setting.key] = setting.value
            return acc
        }, {} as Record<string, string>)

        return NextResponse.json(settingsMap)
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 })
    }
}

export async function PUT(request: Request) {
    try {
        const body = await request.json()

        // Body is expected to be { key: value, key2: value2 }
        const updates = Object.entries(body).map(([key, value]) => {
            return prisma.setting.upsert({
                where: { key },
                update: { value: String(value) },
                create: { key, value: String(value) }
            })
        })

        await prisma.$transaction(updates)

        return NextResponse.json({ message: "Settings updated" })
    } catch (error) {
        return NextResponse.json({ error: "Failed to update settings" }, { status: 500 })
    }
}
