"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { DoorOpen } from "lucide-react"
import Menubar from "./Menubar"

interface WelcomeScreenProps {
  onSelectOption: (option: "gallery" | "showroom") => void
}

const HatIcon = () => (
  <svg viewBox="0 0 100 60" className="w-16 h-16 text-[#8B7355] opacity-80" fill="currentColor">
    <path d="M10 45C10 45 20 40 50 40C80 40 90 45 90 45C90 45 85 52 50 52C15 52 10 45 10 45Z" />
    <path d="M30 40C30 40 32 15 50 15C68 15 70 40 70 40" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
)

export function WelcomeScreen({ onSelectOption }: WelcomeScreenProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  return (
    <>
      <div className="min-h-screen w-full bg-[#f6f6f6] flex justify-center overflow-x-hidden font-sans relative">

        {/* --- Decorative Sidebars (Desktop Only) --- */}
        {/* 'Space above' via top offset, 'not so thick' via width, 'span to bottom' via bottom-0 */}
        <div className="hidden md:block absolute left-0 top-[180px] bottom-0 w-[2.5vw] max-w-[50px] bg-[#e3d8d1] z-0" />
        <div className="hidden md:block absolute right-0 top-[180px] bottom-0 w-[2.5vw] max-w-[50px] bg-[#e3d8d1] z-0" />

        {/* Central Content Canvas */}
        <div className="w-full max-w-[1800px] min-h-screen flex flex-col relative z-10">

          {/* --- Header / Logo --- */}
          <header className="flex justify-center pt-8 pb-4 shrink-0 mb-4">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative w-48 h-28"
            >
              <Image
                src="/Logo_Tirabasso.png"
                alt="Tirabasso Logo"
                fill
                className="object-contain"
                priority
              />
            </motion.div>
          </header>

          {/* --- Main Content Area with Frame --- */}
          {/* The Frame is a Flex Container */}
          <div className="flex-1 mx-[4vw] mb-[4vh] border-[10px] md:border-[14px] border-[#DDD0C7] flex flex-col relative">

            {/* Top Spacer area (above the hat line) */}
            <div className="flex min-h-[100px]" />

            {/* --- Horizon Line & Hat Section --- */}
            <div className="relative w-full flex items-center shrink-0 z-10">
              {/* Left Line */}
              <div className="h-[2px] bg-[#e8e2dd] flex-1" />

              {/* Center Hat Container - Negative margin to float over the line */}
              <div className="relative shrink-0 mx-4 md:mx-8 -my-24 md:-my-32">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="relative w-[280px] h-[200px] md:w-[480px] md:h-[340px]"
                >
                  <Image
                    src="/hatc.png"
                    alt="Tirabasso Hat"
                    fill
                    className="object-contain drop-shadow-2xl"
                    priority
                  />
                </motion.div>
              </div>

              {/* Right Line */}
              <div className="h-[2px] bg-[#e8e2dd] flex-1" />
            </div>

            {/* --- Cards Section --- */}
            <div className="flex-1 flex flex-col md:flex-row items-center justify-center p-6 md:p-16 gap-8 md:gap-16 mt-12">

              {/* Gallery Card */}
              <motion.button
                onClick={() => onSelectOption("gallery")}
                onMouseEnter={() => setHoveredCard("gallery")}
                onMouseLeave={() => setHoveredCard(null)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="group relative h-64 w-full md:max-w-xl rounded-2xl overflow-hidden bg-[#f6f6f6] border border-[#f0ebe6] shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative h-full w-full flex flex-col items-center justify-center p-8 text-[#5d5650]">
                  <Image src="./gallery.png" alt="" fill className="object-cover" />
                </div>
              </motion.button>

              {/* Showroom Card */}
              <motion.button
                onClick={() => onSelectOption("showroom")}
                onMouseEnter={() => setHoveredCard("showroom")}
                onMouseLeave={() => setHoveredCard(null)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="group relative h-64 w-full md:max-w-xl rounded-2xl overflow-hidden bg-[#fdfaf5] border border-[#f0ebe6] shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative h-full w-full flex flex-col items-center justify-center p-8 text-[#5d5650]">
                  <Image src="./showroom.png" alt="" fill className="object-cover" />
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
      {/* --- Footer / Menu --- */}
      <div className="w-full mt-auto z-50">
        {/* Separator Line - Spanning width with margins */}
        <div className="w-[90%] mx-auto h-[1px] bg-[#d9cfc4] mb-6" />

        {/* Menu Button Container */}
        <div className="w-full flex justify-center pb-6 md:justify-end md:pr-12 md:pb-8">
          <Menubar />
        </div>
      </div>
    </>
  )
}
