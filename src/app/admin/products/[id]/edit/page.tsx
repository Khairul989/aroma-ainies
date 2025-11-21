"use client"

import ProductForm from "@/components/admin/product-form"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"

export default function EditProductPage() {
    const params = useParams()
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`/api/admin/products/${params.id}`)
                if (res.ok) {
                    const data = await res.json()
                    // Transform images array to just URLs
                    const transformedData = {
                        ...data,
                        images: data.images.map((img: any) => img.url)
                    }
                    setProduct(transformedData)
                }
            } catch (error) {
                console.error("Failed to fetch product", error)
            } finally {
                setLoading(false)
            }
        }

        if (params.id) {
            fetchProduct()
        }
    }, [params.id])

    if (loading) return <div>Loading...</div>
    if (!product) return <div>Product not found</div>

    return <ProductForm initialData={product} isEditing />
}
