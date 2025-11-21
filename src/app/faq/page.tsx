import { Navbar } from "@/components/navbar"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

export default function FAQPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 container py-12 px-4 md:px-6">
                <div className="max-w-3xl mx-auto space-y-8">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight mb-4">Frequently Asked Questions</h1>
                        <p className="text-xl text-muted-foreground">
                            Everything you need to know about ordering from Aroma Aienis
                        </p>
                    </div>

                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="item-1">
                            <AccordionTrigger>How do I place an order?</AccordionTrigger>
                            <AccordionContent>
                                Simply browse our catalog, select the bouquet you like, and click the "Order via WhatsApp" button.
                                This will open WhatsApp with a pre-filled message containing the product details.
                                You can then customize your order and send it to us.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-2">
                            <AccordionTrigger>What are your delivery options?</AccordionTrigger>
                            <AccordionContent>
                                We offer delivery services within our service area. Delivery fees and availability will be discussed
                                when you place your order via WhatsApp. We can also arrange for pickup if you prefer.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-3">
                            <AccordionTrigger>How fresh are the flowers?</AccordionTrigger>
                            <AccordionContent>
                                All our bouquets are made to order using the freshest flowers available. We source our flowers from
                                trusted suppliers and create each arrangement just before delivery to ensure maximum freshness.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-4">
                            <AccordionTrigger>Can I customize my bouquet?</AccordionTrigger>
                            <AccordionContent>
                                Yes! We welcome customization requests. When you contact us via WhatsApp, let us know your preferences
                                for colors, flower types, or any special requirements. We'll do our best to accommodate your needs.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-5">
                            <AccordionTrigger>What payment methods do you accept?</AccordionTrigger>
                            <AccordionContent>
                                Payment details will be provided when you place your order via WhatsApp. We accept various payment methods
                                including bank transfer and e-wallets for your convenience.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-6">
                            <AccordionTrigger>Do you offer same-day delivery?</AccordionTrigger>
                            <AccordionContent>
                                Same-day delivery may be available depending on the time of order and our current schedule.
                                Please contact us via WhatsApp as early as possible to check availability.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </main >
            <footer className="py-6 border-t text-center text-sm text-muted-foreground">
                © 2025 Aroma Aienis
            </footer>
        </div >
    )
}
