"use client"

import Link from "next/link"
import { Cloud, Cpu, Lock, Zap } from "lucide-react"
import { motion } from "motion/react"
import { GalaxyBg } from "@/components/GalaxyBg"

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
                className="relative mx-auto flex w-full max-w-7xl justify-end"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
            >
                <div className="flex max-w-2xl flex-col items-end text-right">
                    <h1 className="leading-tight">
                        <span className="block text-3xl font-light sm:text-4xl">Run your</span>
                        <span className="block bg-gradient-to-r from-sky-300 via-indigo-300 to-fuchsia-300 bg-clip-text pb-2 text-5xl font-extrabold tracking-tight text-transparent sm:text-7xl">
                            Whole business
                        </span>
                        <span className="block text-2xl font-medium italic text-gray-200 sm:text-4xl">from One ERP Solution</span>
                    </h1>

                    <Link href="/contact" className="mt-8 rounded-full bg-white px-7 py-3 font-semibold text-black transition hover:bg-gray-200">
                        Book a free demo
                    </Link>

                    <div className="mt-12 grid gap-4 sm:grid-cols-2">
                        {qualities.map(({ title, text, Icon }) => (
                            <div key={title} className="rounded-xl border border-white/15 bg-black/40 p-5 text-left backdrop-blur-sm">
                                <h3 className="flex items-center gap-2 font-semibold">
                                    <Icon className="size-5" />
                                    {title}
                                </h3>
                                <p className="mt-2 text-sm text-gray-400">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

export default Hero
