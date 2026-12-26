"use client"

import { GalaxyBg } from "@/components/GalaxyBg"
import { Badge } from '@/components/ui/badge'
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { motion, type Variants } from "motion/react"

// Animation variants for staggered children
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1,
        },
    },
}

const fadeUpVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 20,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut",  // Using named easing instead of custom bezier
        },
    },
}

const scaleInVariants: Variants = {
    hidden: {
        opacity: 0,
        scale: 0.95,
    },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: "easeOut",
        },
    },
}

const Hero = () => {
    return (
        <div className="dark relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-black px-6 py-32 text-center text-white">
            <GalaxyBg />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent backdrop-blur-md [mask-image:linear-gradient(to_top,black,transparent)]" />
            <motion.div
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                    Run your whole business from one ERP
                </h1>
                <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-300">
                    Accounts, stock, sales, production and payroll stay connected, so your reports match and decisions come faster.
                </p>
                <div className="mt-8 flex justify-center">
                    <ShimmerButton>Book a free demo</ShimmerButton>
                </div>
            </motion.div>
        </div>
    )
}

export default Hero
