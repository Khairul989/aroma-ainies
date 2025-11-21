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
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useEffect, useState } from "react"
import ImageUpload from "./image-upload"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

const productSchema = z.object({
    name: z.string().min(1, "Name is required"),
    slug: z.string().min(1, "Slug is required"),
    description: z.string().optional(),
    basePrice: z.coerce.number().min(0, "Price must be positive"),
    status: z.enum(["AVAILABLE", "UNAVAILABLE", "PREORDER"]),
    categoryId: z.string().min(1, "Category is required"),
    images: z.array(z.string()),
    isFeatured: z.boolean().default(false),
})

type ProductFormValues = z.infer<typeof productSchema>

interface ProductFormProps {
    initialData?: ProductFormValues & { id: string }
    isEditing?: boolean
}

export default function ProductForm({ initialData, isEditing = false }: ProductFormProps) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [categories, setCategories] = useState<{ id: string; name: string }[]>([])

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<ProductFormValues>({
        resolver: zodResolver(productSchema) as any,
        defaultValues: initialData || {
            name: "",
            slug: "",
            description: "",
            basePrice: 0,
            status: "AVAILABLE",
            categoryId: "",
            images: [],
            isFeatured: false,
        },
    })

    const name = watch("name")
    const images = watch("images")
    const isFeatured = watch("isFeatured")

    useEffect(() => {
        // Fetch categories for the dropdown
        const fetchCategories = async () => {
            try {
                const res = await fetch("/api/admin/categories")
                const data = await res.json()
                setCategories(data)
            } catch (error) {
                console.error("Failed to fetch categories", error)
            }
        }
        fetchCategories()
    }, [])

    // Auto-generate slug from name if creating new
    useEffect(() => {
        if (!isEditing && name) {
            const slug = name
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/(^-|-$)+/g, "")
            setValue("slug", slug)
        }
    }, [name, isEditing, setValue])

    const onSubmit = async (data: ProductFormValues) => {
        setLoading(true)
        try {
            const url = isEditing
                ? `/api/admin/products/${initialData?.id}`
                : "/api/admin/products"

            const method = isEditing ? "PUT" : "POST"

            const res = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            })

            if (!res.ok) throw new Error("Failed to save product")

            router.push("/admin/products")
            router.refresh()
        } catch (error) {
            console.error(error)
            alert("Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex flex-col gap-6 max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" asChild>
                    <Link href="/admin/products">
                        <ChevronLeft className="h-4 w-4" />
                        <span className="sr-only">Back</span>
                    </Link>
                </Button>
                <h1 className="text-2xl font-bold tracking-tight">
                    {isEditing ? "Edit Product" : "Create Product"}
                </h1>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="grid gap-6 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
                    <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Product Details</CardTitle>
                                <CardDescription>
                                    Basic information about the product.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-6">
                                    <div className="grid gap-3">
                                        <Label htmlFor="name">Name</Label>
                                        <Input
                                            id="name"
                                            {...register("name")}
                                            placeholder="e.g. Red Rose Bouquet"
                                        />
                                        {errors.name && (
                                            <p className="text-sm text-destructive">{errors.name.message}</p>
                                        )}
                                    </div>

                                    <div className="grid gap-3">
                                        <Label htmlFor="slug">Slug</Label>
                                        <Input
                                            id="slug"
                                            {...register("slug")}
                                            placeholder="e.g. red-rose-bouquet"
                                        />
                                        {errors.slug && (
                                            <p className="text-sm text-destructive">{errors.slug.message}</p>
                                        )}
                                    </div>

                                    <div className="grid gap-3">
                                        <Label htmlFor="description">Description</Label>
                                        <Textarea
                                            id="description"
                                            {...register("description")}
                                            className="min-h-32"
                                            placeholder="Product description..."
                                        />
                                    </div>

                                    <div className="grid gap-3">
                                        <Label htmlFor="basePrice">Price (RM)</Label>
                                        <Input
                                            id="basePrice"
                                            type="number"
                                            step="0.01"
                                            {...register("basePrice")}
                                            placeholder="0.00"
                                        />
                                        {errors.basePrice && (
                                            <p className="text-sm text-destructive">{errors.basePrice.message}</p>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Status</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-6">
                                    <div className="grid gap-3">
                                        <Label htmlFor="status">Status</Label>
                                        <Select
                                            onValueChange={(val) => setValue("status", val as any)}
                                            defaultValue={initialData?.status || "AVAILABLE"}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select status" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="AVAILABLE">Available</SelectItem>
                                                <SelectItem value="UNAVAILABLE">Unavailable</SelectItem>
                                                <SelectItem value="PREORDER">Pre-order</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="grid gap-3">
                                        <div className="flex items-center space-x-2">
                                            <Checkbox
                                                id="isFeatured"
                                                checked={isFeatured}
                                                onCheckedChange={(checked) => setValue("isFeatured", checked as boolean)}
                                            />
                                            <Label htmlFor="isFeatured" className="text-sm font-normal cursor-pointer">
                                                Show in Featured Collection on homepage
                                            </Label>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Category</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-6">
                                    <div className="grid gap-3">
                                        <Label htmlFor="category">Category</Label>
                                        <Select
                                            onValueChange={(val) => setValue("categoryId", val)}
                                            defaultValue={initialData?.categoryId}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select category" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {categories.map((category) => (
                                                    <SelectItem key={category.id} value={category.id}>
                                                        {category.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        {errors.categoryId && (
                                            <p className="text-sm text-destructive">{errors.categoryId.message}</p>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Product Images</CardTitle>
                                <CardDescription>
                                    Upload images of the bouquet.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ImageUpload
                                    value={images}
                                    onChange={(urls) => setValue("images", urls)}
                                />
                            </CardContent>
                        </Card>
                    </div>
                </div>

                <div className="flex items-center justify-end gap-2 mt-6">
                    <Button variant="outline" asChild>
                        <Link href="/admin/products">Discard</Link>
                    </Button>
                    <Button type="submit" disabled={loading}>
                        {loading ? "Saving..." : "Save Product"}
                    </Button>
                </div>
            </form>
        </div>
    )
}
