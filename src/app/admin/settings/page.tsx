"use client"

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useEffect, useState } from "react"
import { Loader2 } from "lucide-react"

const settingsSchema = z.object({
    business_name: z.string().min(1, "Business Name is required"),
    tagline: z.string().optional(),
    whatsapp_number: z.string().optional(),
    social_instagram: z.string().optional(),
    social_tiktok: z.string().optional(),
    business_hours: z.string().optional(),
})

type SettingsFormValues = z.infer<typeof settingsSchema>

export default function SettingsPage() {
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<SettingsFormValues>({
        resolver: zodResolver(settingsSchema),
        defaultValues: {
            business_name: "",
            tagline: "",
            whatsapp_number: "",
            social_instagram: "",
            social_tiktok: "",
            business_hours: "",
        },
    })

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const res = await fetch("/api/admin/settings")
                if (res.ok) {
                    const data = await res.json()
                    // Set form values from API response
                    Object.keys(data).forEach((key) => {
                        // @ts-ignore
                        setValue(key, data[key])
                    })
                }
            } catch (error) {
                console.error("Failed to fetch settings", error)
            } finally {
                setLoading(false)
            }
        }

        fetchSettings()
    }, [setValue])

    const onSubmit = async (data: SettingsFormValues) => {
        setSaving(true)
        try {
            const res = await fetch("/api/admin/settings", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            })

            if (!res.ok) throw new Error("Failed to save settings")

            alert("Settings saved successfully!")
        } catch (error) {
            console.error(error)
            alert("Failed to save settings")
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-6 max-w-2xl">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">
                    Manage your store's global settings.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>General Information</CardTitle>
                    <CardDescription>
                        Basic details about your business.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
                        <div className="grid gap-3">
                            <Label htmlFor="business_name">Business Name</Label>
                            <Input
                                id="business_name"
                                {...register("business_name")}
                                placeholder="Aroma Aienis"
                            />
                            {errors.business_name && (
                                <p className="text-sm text-destructive">{errors.business_name.message}</p>
                            )}
                        </div>

                        <div className="grid gap-3">
                            <Label htmlFor="tagline">Tagline</Label>
                            <Input
                                id="tagline"
                                {...register("tagline")}
                                placeholder="Handcrafted bouquets for every occasion"
                            />
                        </div>

                        <div className="grid gap-3">
                            <Label htmlFor="whatsapp_number">WhatsApp Number</Label>
                            <Input
                                id="whatsapp_number"
                                {...register("whatsapp_number")}
                                placeholder="60123456789"
                            />
                            <p className="text-xs text-muted-foreground">
                                Include country code without '+' (e.g. 60123456789)
                            </p>
                        </div>

                        <div className="grid gap-3">
                            <Label htmlFor="social_instagram">Instagram URL</Label>
                            <Input
                                id="social_instagram"
                                {...register("social_instagram")}
                                placeholder="https://instagram.com/..."
                            />
                        </div>

                        <div className="grid gap-3">
                            <Label htmlFor="social_tiktok">TikTok URL</Label>
                            <Input
                                id="social_tiktok"
                                {...register("social_tiktok")}
                                placeholder="https://tiktok.com/..."
                            />
                        </div>

                        <div className="grid gap-3">
                            <Label htmlFor="business_hours">Business Hours</Label>
                            <textarea
                                id="business_hours"
                                {...register("business_hours")}
                                className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                placeholder="Monday - Friday: 9:00 AM - 6:00 PM&#10;Saturday: 10:00 AM - 4:00 PM&#10;Sunday: Closed"
                            />
                            <p className="text-xs text-muted-foreground">
                                Enter your business hours (one line per day or time range)
                            </p>
                        </div>

                        <div className="flex justify-end">
                            <Button type="submit" disabled={saving}>
                                {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Save Changes
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
