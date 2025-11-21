"use client"

import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { MessageCircle, Instagram, Music2 } from "lucide-react"
import { useEffect, useState } from "react"

export default function ContactPage() {
    const [settings, setSettings] = useState<any>({})

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const res = await fetch("/api/admin/settings")
                const data = await res.json()
                setSettings(data)
            } catch (error) {
                console.error("Failed to fetch settings", error)
            }
        }

        fetchSettings()
    }, [])

    const handleWhatsApp = () => {
        if (settings.whatsapp_number) {
            const message = encodeURIComponent("Hi, saya nak order bouquet 💐")
            window.open(`https://wa.me/${settings.whatsapp_number}?text=${message}`, "_blank")
        }
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 container py-12 px-4 md:px-6">
                <div className="max-w-3xl mx-auto space-y-8">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight mb-4">Get in Touch</h1>
                        <p className="text-xl text-muted-foreground">
                            We'd love to hear from you! Reach out to us via WhatsApp or social media.
                        </p>
                    </div>

                    <div className="grid gap-6">
                        <div className="border rounded-lg p-6 space-y-4">
                            <h2 className="text-2xl font-semibold">Contact Us</h2>
                            <div className="space-y-3">
                                <div>
                                    <h3 className="font-medium mb-2">WhatsApp</h3>
                                    <Button onClick={handleWhatsApp} className="gap-2">
                                        <MessageCircle className="h-4 w-4" />
                                        Chat with us on WhatsApp
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {(settings.social_instagram || settings.social_tiktok) && (
                            <div className="border rounded-lg p-6 space-y-4">
                                <h2 className="text-2xl font-semibold">Follow Us</h2>
                                <div className="flex gap-4">
                                    {settings.social_instagram && (
                                        <Button variant="outline" asChild>
                                            <a href={settings.social_instagram} target="_blank" rel="noopener noreferrer" className="gap-2">
                                                <Instagram className="h-4 w-4" />
                                                Instagram
                                            </a>
                                        </Button>
                                    )}
                                    {settings.social_tiktok && (
                                        <Button variant="outline" asChild>
                                            <a href={settings.social_tiktok} target="_blank" rel="noopener noreferrer" className="gap-2">
                                                <Music2 className="h-4 w-4" />
                                                TikTok
                                            </a>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="border rounded-lg p-6 space-y-4">
                            <h2 className="text-2xl font-semibold">Business Hours</h2>
                            <div className="space-y-2 text-muted-foreground">
                                {settings.business_hours ? (
                                    <pre className="whitespace-pre-wrap font-sans">{settings.business_hours}</pre>
                                ) : (
                                    <>
                                        <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                                        <p>Saturday: 10:00 AM - 4:00 PM</p>
                                        <p>Sunday: Closed</p>
                                    </>
                                )}
                                <p className="text-sm italic mt-4">
                                    * Hours may vary during holidays. Please contact us via WhatsApp to confirm.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="py-6 border-t text-center text-sm text-muted-foreground">
                © 2025 Aroma Aienis
            </footer>
        </div>
    )
}
