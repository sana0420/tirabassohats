"use client"

import React from 'react'
import { useState } from 'react'
import { Menu } from "lucide-react"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { NavMenu } from "@/components/nav-menu"

function Menubar() {
    const [menuOpen, setMenuOpen] = useState(false)
    return (
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
                <button
                    className="flex flex-col items-center gap-1 text-stone-500 hover:text-stone-700 transition-colors group"
                    aria-label="Open menu"
                >
                    <Menu className="h-4 w-4 stroke-[1.5]" />
                    <span className="text-[10px] uppercase tracking-wider font-normal">MENU</span>
                </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-stone-50">
                <SheetHeader>
                    <SheetTitle className="text-left text-xl font-bold text-stone-900 border-b border-stone-200 pb-4">
                        Menu
                    </SheetTitle>
                </SheetHeader>
                <NavMenu onClose={() => setMenuOpen(false)} />
            </SheetContent>
        </Sheet>
    )
}

export default Menubar