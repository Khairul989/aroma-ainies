"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { generateWhatsAppLink, generateProductOrderMessage } from "@/lib/whatsapp"

interface Product {
    id: string
    name: string
    slug: string
    description: string | null
    basePrice: number
    status: string
    category: { name: string }
    images: { url: string; isPrimary: boolean }[]
}

export default function ProductDetailPage() {
    const params = useParams()
    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)
    const [whatsappNumber, setWhatsappNumber] = useState("")
    const [selectedImage, setSelectedImage] = useState(0)

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`/api/admin/products?slug=${params.slug}`)
                const data = await res.json()
                // Find product by slug
                const foundProduct = data.find((p: Product) => p.slug === params.slug)
                setProduct(foundProduct || null)
            } catch (error) {
                console.error("Failed to fetch product", error)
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

        fetchProduct()
        fetchSettings()
    }, [params.slug])

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-16">
                <div className="text-center">Loading...</div>
            </div>
        )
    }

    if (!product) {
        return (
            <div className="container mx-auto px-4 py-16">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Product not found</h1>
                    <Button asChild>
                        <Link href="/products">Back to Catalog</Link>
                    </Button>
                </div>
            </div>
        )
    }

    const handleOrderNow = () => {
        if (!whatsappNumber) {
            alert("WhatsApp number not configured. Please contact the store directly.")
            return
        }

        const productUrl = `${window.location.origin}/products/${product.slug}`
        const message = generateProductOrderMessage(
            product.name,
            Number(product.basePrice),
            productUrl
        )
        const whatsappLink = generateWhatsAppLink(whatsappNumber, message)
        window.open(whatsappLink, "_blank")
    }

    const getStatusBadge = (status: string) => {
        const variants: Record<string, "default" | "secondary" | "destructive"> = {
            AVAILABLE: "default",
            UNAVAILABLE: "destructive",
            PREORDER: "secondary",
        }
        return <Badge variant={variants[status] || "default"}>{status}</Badge>
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <Button variant="ghost" asChild className="mb-6">
                <Link href="/products">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Catalog
                </Link>
            </Button>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Images */}
                <div className="space-y-4">
                    {product.images.length > 0 ? (
                        <>
                            <div className="aspect-square relative rounded-lg overflow-hidden border">
                                <Image
                                    src={product.images[selectedImage]?.url || product.images[0].url}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {product.images.length > 1 && (
                                <div className="grid grid-cols-4 gap-2">
                                    {product.images.map((image, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedImage(idx)}
                                            className={`aspect-square relative rounded-md overflow-hidden border-2 ${selectedImage === idx ? "border-primary" : "border-transparent"
                                                }`}
                                        >
                                            <Image
                                                src={image.url}
                                                alt={`${product.name} ${idx + 1}`}
                                                fill
                                                className="object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="aspect-square rounded-lg bg-muted flex items-center justify-center">
                            <span className="text-muted-foreground">No image available</span>
                        </div>
                    )}
                </div>

                {/* Details */}
                <div className="space-y-6">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <h1 className="text-3xl font-bold">{product.name}</h1>
                            {getStatusBadge(product.status)}
                        </div>
                        <p className="text-muted-foreground">{product.category.name}</p>
                    </div>

                    <div className="text-3xl font-bold text-primary">
                        RM {Number(product.basePrice).toFixed(2)}
                    </div>

                    {product.description && (
                        <div>
                            <h2 className="text-lg font-semibold mb-2">Description</h2>
                            <p className="text-muted-foreground whitespace-pre-line">
                                {product.description}
                            </p>
                        </div>
                    )}

                    <div className="space-y-3">
                        <Button
                            onClick={handleOrderNow}
                            size="lg"
                            className="w-full gap-2"
                            disabled={product.status === "UNAVAILABLE"}
                        >
                            <MessageCircle className="h-5 w-5" />
                            {product.status === "UNAVAILABLE" ? "Currently Unavailable" : "Order via WhatsApp"}
                        </Button>
                        {product.status === "PREORDER" && (
                            <p className="text-sm text-muted-foreground text-center">
                                This item is available for pre-order
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
