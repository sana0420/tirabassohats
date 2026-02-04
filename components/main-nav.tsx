"use client"

import { useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import Image from "next/image"
import { ArrowLeft, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { NavMenu } from "@/components/nav-menu"

export function MainNav() {
    const pathname = usePathname()
    const router = useRouter()
    const [open, setOpen] = useState(false)

    const isHome = pathname === "/"

    return (
        <>
            {/* Header for non-home pages */}
            {!isHome && (
                <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-white/10 backdrop-blur-md border-b border-white/20 shadow-sm transition-all duration-300">
                    <div className="flex-1 flex justify-start">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => router.back()}
                            className="text-stone-800 hover:text-stone-600 hover:bg-white/20"
                        >
                            <ArrowLeft className="h-6 w-6" />
                            <span className="sr-only">Go back</span>
                        </Button>
                    </div>

                    <div className="flex-1 flex justify-center">
                        <div className="relative w-32 h-10">
                            <Image
                                src="/Logo_Tirabasso.png"
                                alt="Logo"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>

                    <div className="flex-1 flex justify-end">
                        {/* Empty space to maintain layout */}
                    </div>
                </header>
            )}
        </>
    )
}
