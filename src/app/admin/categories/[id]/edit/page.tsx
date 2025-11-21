"use client"

import CategoryForm from "@/components/admin/category-form"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"

export default function EditCategoryPage() {
    const params = useParams()
    const [category, setCategory] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const res = await fetch(`/api/admin/categories/${params.id}`)
                if (res.ok) {
                    const data = await res.json()
                    setCategory(data)
                }
            } catch (error) {
                console.error("Failed to fetch category", error)
            } finally {
                setLoading(false)
            }
        }

        if (params.id) {
            fetchCategory()
        }
    }, [params.id])

    if (loading) return <div>Loading...</div>
    if (!category) return <div>Category not found</div>

    return <CategoryForm initialData={category} isEditing />
}
