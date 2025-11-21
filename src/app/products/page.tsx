"use client"

import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Search } from "lucide-react"
import { useEffect, useState } from "react"
import Image from "next/image"

interface Product {
    id: string
    name: string
    slug: string
    description: string | null
    basePrice: number
    status: string
    category: { name: string }
    images: { url: string }[]
}

export default function CatalogPage() {
    const [products, setProducts] = useState<Product[]>([])
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
    const [searchQuery, setSearchQuery] = useState("")
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("/api/admin/products")
                const data = await res.json()
                setProducts(data)
                setFilteredProducts(data)
            } catch (error) {
                console.error("Failed to fetch products", error)
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    useEffect(() => {
        if (searchQuery) {
            const filtered = products.filter((product) =>
                product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.description?.toLowerCase().includes(searchQuery.toLowerCase())
            )
            setFilteredProducts(filtered)
        } else {
            setFilteredProducts(products)
        }
    }, [searchQuery, products])

    const getStatusBadge = (status: string) => {
        if (status === "PREORDER") {
            return <Badge className="absolute top-2 right-2" variant="secondary">Pre-order</Badge>
        }
        if (status === "UNAVAILABLE") {
            return <Badge className="absolute top-2 right-2" variant="destructive">Unavailable</Badge>
        }
        return null
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 py-8 px-4 md:px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col gap-2">
                            <h1 className="text-3xl font-bold tracking-tight">Our Collection</h1>
                            <p className="text-muted-foreground">
                                Browse our wide selection of handcrafted bouquets.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                            <div className="relative w-full sm:w-72">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    type="search"
                                    placeholder="Search bouquets..."
                                    className="pl-8"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                            {loading ? (
                                <div className="col-span-full text-center py-10">Loading...</div>
                            ) : filteredProducts.length === 0 ? (
                                <div className="col-span-full text-center py-10">No products found.</div>
                            ) : (
                                filteredProducts.map((product) => (
                                    <div key={product.id} className="group relative flex flex-col overflow-hidden rounded-lg border bg-card shadow-sm transition-all hover:shadow-md">
                                        <div className="aspect-square bg-muted relative overflow-hidden">
                                            {product.images[0] ? (
                                                <Image
                                                    src={product.images[0].url}
                                                    alt={product.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="absolute inset-0 bg-muted/50 flex items-center justify-center text-muted-foreground">
                                                    No Image
                                                </div>
                                            )}
                                            {getStatusBadge(product.status)}
                                        </div>
                                        <div className="flex flex-col p-3 gap-1">
                                            <h3 className="font-semibold text-sm line-clamp-2">{product.name}</h3>
                                            <div className="mt-auto pt-1 flex items-center justify-between">
                                                <span className="font-bold text-base">RM {Number(product.basePrice).toFixed(2)}</span>
                                            </div>
                                        </div>
                                        <Link href={`/products/${product.slug}`} className="absolute inset-0">
                                            <span className="sr-only">View product</span>
                                        </Link>
                                    </div>
                                ))
                            )}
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

