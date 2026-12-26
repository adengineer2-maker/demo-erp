"use client"

import { Cloud, Cpu, Lock, Zap } from "lucide-react"
import { motion } from "motion/react"
import { GalaxyBg } from "@/components/GalaxyBg"
import { ShimmerButton } from "@/components/ui/shimmer-button"

const qualities = [
    { title: "Cloud Based", text: "Work anywhere with online access.", Icon: Cloud },
    { title: "Powerful", text: "Handles big tasks without slowing down.", Icon: Cpu },
    { title: "Secure", text: "Your data stays safe and private.", Icon: Lock },
    { title: "Fast", text: "Quick and smooth performance every time.", Icon: Zap },
]

const Hero = () => {
    return (
        <div className="dark relative isolate flex min-h-svh items-center overflow-hidden bg-black px-6 py-32 text-white">
            <GalaxyBg />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent backdrop-blur-md [mask-image:linear-gradient(to_top,black,transparent)]" />

            <motion.div
                className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[auto_1fr]"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
            >
                <div className="flex flex-col items-start text-left">
                    <h1 className="flex flex-col gap-3 text-[34px] font-bold tracking-tight sm:text-[58px]">
                        <span className="leading-none">Run your</span>
                        <span className="bg-gradient-to-r from-sky-300 via-indigo-300 to-fuchsia-300 bg-clip-text leading-none text-5xl font-extrabold text-transparent sm:text-7xl">
                            Whole Business
                        </span>
                        <span className="leading-none sm:whitespace-nowrap">from One ERP Solution</span>
                    </h1>
                    <div className="mt-8">
                        <ShimmerButton>Book a free demo</ShimmerButton>
                    </div>
                </div>

                <div className="grid w-full gap-4 sm:grid-cols-2 lg:max-w-lg lg:justify-self-end">
                        {qualities.map(({ title, text, Icon }) => (
                            <div key={title} className="rounded-2xl bg-white/10 p-5 shadow-lg shadow-black/40 backdrop-blur-md">
                                <h3 className="flex items-center gap-2 font-semibold">
                                    <Icon className="size-5" />
                                    {title}
                                </h3>
                                <p className="mt-2 text-sm text-gray-300">{text}</p>
                            </div>
                        ))}
                </div>
            </motion.div>
        </div>
    )
}

export default Hero
