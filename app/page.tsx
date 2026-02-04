"use client"

import { useRouter } from "next/navigation"
import { WelcomeScreen } from "@/components/welcome-screen"

export default function Home() {
  const router = useRouter()

  const handleSelectOption = (option: "gallery" | "showroom") => {
    router.push(`/${option}`)
  }

  return <WelcomeScreen onSelectOption={handleSelectOption} />
}
