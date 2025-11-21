"use client"

import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"
import Image from "next/image"

interface Product {
  id: string
  name: string
  slug: string
  basePrice: number
  images: { url: string }[]
}

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [whatsappNumber, setWhatsappNumber] = useState("")

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const res = await fetch("/api/admin/products")
        const data = await res.json()
        // Filter products marked as featured
        const featured = data.filter((p: any) => p.isFeatured).slice(0, 3)
        setFeaturedProducts(featured)
      } catch (error) {
        console.error("Failed to fetch products", error)
      } finally {
        setLoading(false)
      }
    }

    const fetchSettings = async () => {
      try {
        const res = await fetch("/api/admin/settings")
        const data = await res.json()
        setWhatsappNumber(data.whatsapp_number || "")
      } catch (error) {
        console.error("Failed to fetch settings", error)
      }
    }

    fetchFeaturedProducts()
    fetchSettings()
  }, [])

  const handleWhatsAppClick = () => {
    if (whatsappNumber) {
      const message = encodeURIComponent("Hi, saya nak order bouquet 💐")
      window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank")
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary/30">
          <div className="container px-4 md:px-6">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="flex flex-col space-y-4 text-center lg:text-left">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none text-primary-foreground dark:text-primary">
                    Beautiful Bouquets for Every Occasion
                  </h1>
                  <p className="mx-auto lg:mx-0 max-w-[700px] text-muted-foreground md:text-xl">
                    Handcrafted with love. Fresh flowers, stunning arrangements, and delivered to your doorstep.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button asChild size="lg" className="rounded-full">
                    <Link href="/products">
                      Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" className="rounded-full" asChild>
                    <Link href="/contact">Contact Us</Link>
                  </Button>
                </div>
              </div>
              <div
                className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl cursor-pointer hover:shadow-3xl transition-shadow bg-white"
                onClick={handleWhatsAppClick}
              >
                <Image
                  src="/bouquet image.png"
                  alt="Beautiful bouquet arrangement - Click to order via WhatsApp"
                  fill
                  className="object-contain p-4"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {!loading && featuredProducts.length > 0 && (
          <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
              <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Featured Collections</h2>
                  <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Explore our most popular arrangements.
                  </p>
                </div>
              </div>
              <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 sm:grid-cols-2 md:grid-cols-3 lg:gap-12">
                {featuredProducts.map((product) => (
                  <div key={product.id} className="group relative overflow-hidden rounded-lg border bg-background shadow-sm transition-all hover:shadow-md">
                    <div className="aspect-4/5 relative bg-muted overflow-hidden">
                      {product.images[0] ? (
                        <Image
                          src={product.images[0].url}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full bg-muted" />
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-semibold">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">Starting at RM {Number(product.basePrice).toFixed(2)}</p>
                    </div>
                    <Link href={`/products/${product.slug}`} className="absolute inset-0">
                      <span className="sr-only">View product</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">© 2025 Aroma Aienis. All rights reserved.</p>
        {/* <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav> */}
      </footer>
    </div>
  )
}

