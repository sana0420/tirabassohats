"use client"

import { useState } from "react"
import { StartScreen } from "@/components/start-screen"

export default function ShowroomPage() {
    const [selectedCollection, setSelectedCollection] = useState<"summer" | "winter" | null>(null)

    const handleSelectCollection = (collection: "summer" | "winter") => {
        setSelectedCollection(collection)
    }

    // NOTE: "Back" is now handled by MainNav for page navigation.
    // Locally, if we want to deselect collection, we might need a specific button or handle it differently.
    // However, the prompt asked for "Back buttons" generic. 
    // If the user clicks MainNav Back, it goes to Welcome Screen.
    // We can add a "Close" button for the iframe specifically if desired, but 
    // keeping it simple: Iframe takes over, Global Back takes you out.

    if (!selectedCollection) {
        return <StartScreen onSelectCollection={handleSelectCollection} />
    }

    const url = selectedCollection === "summer"
        ? "https://tirabisso.netlify.app/"
        : "https://wintertirabasso.netlify.app/"

    return (
        <div className="fixed inset-0 z-40 pt-20 bg-black">
            <iframe
                src={url}
                className="w-full h-full border-none"
                title={`${selectedCollection} collection showroom`}
                allow="accelerometer; autoplay; camera; gyroscope; payment"
            />
        </div>
    )
}
