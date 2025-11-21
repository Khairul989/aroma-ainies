import { Navbar } from "@/components/navbar"

export default function AboutPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 container py-12 px-4 md:px-6">
                <div className="max-w-3xl mx-auto space-y-8">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight mb-4">About Aroma Aienis</h1>
                        <p className="text-xl text-muted-foreground">
                            Crafting beautiful moments with handpicked flowers
                        </p>
                    </div>

                    <div className="space-y-6">
                        <section>
                            <h2 className="text-2xl font-semibold mb-3">Our Story</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Aroma Aienis was born from a passion for creating beautiful floral arrangements that bring joy to every occasion.
                                We believe that flowers have the power to express emotions and create lasting memories.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                To provide our customers with the freshest, most beautiful bouquets crafted with care and attention to detail.
                                Every arrangement is made to order, ensuring that you receive only the best quality flowers.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-3">What Makes Us Special</h2>
                            <ul className="space-y-2 text-muted-foreground">
                                <li className="flex items-start">
                                    <span className="mr-2">•</span>
                                    <span>Handcrafted arrangements made with love</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="mr-2">•</span>
                                    <span>Fresh flowers sourced from trusted suppliers</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="mr-2">•</span>
                                    <span>Personalized service for every customer</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="mr-2">•</span>
                                    <span>Convenient ordering via WhatsApp</span>
                                </li>
                            </ul>
                        </section>
                    </div>
                </div>
            </main>
            <footer className="py-6 border-t text-center text-sm text-muted-foreground">
                © 2025 Aroma Aienis
            </footer>
        </div>
    )
}
