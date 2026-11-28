"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { GridPattern } from "@/components/ui/grid-pattern";

export default function SectionWrapper({ id = "", title, children }) {
    return (
        <section
            id={id}
            className="relative overflow-hidden py-14 md:py-20 scroll-mt-6 bg-zinc-50/60 dark:bg-[#0A0A0A]"
        >
            <GridPattern
                width={40}
                height={40}
                x={-1}
                y={-1}
                strokeDasharray={"4 2"}
                className={cn(
                    "absolute inset-0 h-full w-full stroke-gray-300/35 fill-gray-300/35 dark:stroke-gray-800/50 dark:fill-gray-800/50 z-0",
                    "[mask-image:linear-gradient(to_bottom,white,transparent_50%)]",
                )}
            />

            <div className="container relative mx-auto w-full max-w-6xl px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    className="mx-auto mb-10 md:mb-12 max-w-3xl text-center"
                >
                    {title}
                </motion.div>
                {children}
            </div>
        </section>
    );
}