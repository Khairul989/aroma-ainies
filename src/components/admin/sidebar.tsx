"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Package, FolderTree, Settings, LogOut, Menu } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { signOut } from "next-auth/react"
import { useState } from "react"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"

const sidebarItems = [
    {
        title: "Dashboard",
        href: "/admin",
        icon: LayoutDashboard,
    },
    {
        title: "Products",
        href: "/admin/products",
        icon: Package,
    },
    {
        title: "Categories",
        href: "/admin/categories",
        icon: FolderTree,
    },
    {
        title: "Settings",
        href: "/admin/settings",
        icon: Settings,
    },
]

function SidebarContent({ onItemClick }: { onItemClick?: () => void }) {
    const pathname = usePathname()

    const handleLogout = async () => {
        await signOut({ callbackUrl: "/admin/login" })
    }

    return (
        <>
            <div className="flex-1 overflow-auto py-2">
                <nav className="grid items-start px-4 text-sm font-medium">
                    {sidebarItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={onItemClick}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary",
                                pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href))
                                    ? "bg-muted text-primary"
                                    : "text-muted-foreground"
                            )}
                        >
                            <item.icon className="h-4 w-4" />
                            {item.title}
                        </Link>
                    ))}
                </nav>
            </div>
            <div className="mt-auto p-4">
                <Button
                    variant="outline"
                    className="w-full justify-start gap-2"
                    onClick={handleLogout}
                >
                    <LogOut className="h-4 w-4" />
                    Logout
                </Button>
            </div>
        </>
    )
}

export function AdminSidebar() {
    const [open, setOpen] = useState(false)

    return (
        <>
            {/* Mobile Header with Menu Button */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-40 flex h-14 items-center gap-4 border-b bg-background px-4">
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <Menu className="h-5 w-5" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-64 p-0">
                        <SheetHeader className="border-b px-6 py-4">
                            <SheetTitle>
                                <Link href="/" className="flex items-center gap-2 font-semibold">
                                    Aroma Aienis
                                </Link>
                            </SheetTitle>
                        </SheetHeader>
                        <div className="flex flex-col h-[calc(100vh-5rem)]">
                            <SidebarContent onItemClick={() => setOpen(false)} />
                        </div>
                    </SheetContent>
                </Sheet>
                <span className="font-semibold">Aroma Aienis Admin</span>
            </div>

            {/* Spacer for mobile header */}
            <div className="lg:hidden h-14" />

            {/* Desktop Sidebar */}
            <div className="hidden lg:flex h-full w-64 flex-col border-r bg-muted/40 fixed left-0 top-0 bottom-0">
                <div className="flex h-14 items-center border-b px-6">
                    <Link href="/" className="flex items-center gap-2 font-semibold">
                        <span className="">Aroma Aienis</span>
                    </Link>
                </div>
                <SidebarContent />
            </div>

            {/* Spacer for desktop sidebar */}
            <div className="hidden lg:block w-64" />
        </>
    )
}


