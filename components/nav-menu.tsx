"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

interface NavMenuProps {
    onClose: () => void
}

export function NavMenu({ onClose }: NavMenuProps) {
    const pathname = usePathname()

    const links = [
        { href: "/", label: "Home" },
        { href: "/gallery", label: "Hat Gallery" },
        { href: "/showroom", label: "Hat Showrooms" },
    ]

    return (
        <div className="flex flex-col gap-6 mt-8">
            {links.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                        "text-2xl font-light hover:text-stone-500 transition-colors",
                        pathname === link.href ? "text-stone-900 font-medium" : "text-stone-400"
                    )}
                >
                    {link.label}
                </Link>
            ))}
        </div>
    )
}
