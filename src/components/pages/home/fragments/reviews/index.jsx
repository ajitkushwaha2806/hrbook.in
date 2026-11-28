"use client";
import Image from "next/image";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import Title from "@/components/global/Title";
import { TESTIMONIALS } from "./helper/constants";
import { AccentText } from "@/components/ui/accent-text";
import SectionWrapper from "@/components/global/section-wrapper";

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.2,
            duration: 0.6,
            ease: "easeOut",
        },
    }),
};

export default function Testimonials() {
    return (
        <SectionWrapper id="reviews" title={
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "200px" }}
                className="mx-auto mb-12 max-w-3xl text-center"
            >
                <Title
                    title={
                        <span className="text-3xl sm:text-4xl md:text-5xl leading-tight inline-block">
                            Our <AccentText>Customers</AccentText>
                        </span>
                    }
                    description="1,200+ HR & Operations teams trust HRBook.in"
                />
            </motion.div >
        }>

            <div className="grid md:grid-cols-3 gap-6">
                {TESTIMONIALS.map((t, i) => (
                    <motion.div
                        key={i}
                        custom={i}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "200px" }}
                        variants={cardVariants}
                        className="rounded-md border border-neutral-200 dark:border-neutral-800 p-5 sm:p-7 backdrop-blur-lg shadow-sm hover:shadow-lg dark:shadow-black/20 bg-white/70 dark:bg-[#10101a]/70 transition-all"
                    >
                        <div className="flex items-center gap-1 text-yellow-500 mb-3">
                            {[...Array(5)].map((_, idx) => (
                                <Star key={idx} size={16} fill="currentColor" />
                            ))}
                        </div>
                        <p className="text-neutral-800 dark:text-neutral-200 text-sm leading-relaxed mb-6 italic">
                            “{t.quote}”
                        </p>
                        <div className="flex items-center gap-3">
                            <Image
                                src={t.img}
                                alt={t.name}
                                width={40}
                                height={40}
                                className="rounded-md object-cover border border-neutral-300 dark:border-neutral-600"
                            />
                            <div>
                                <div className="text-sm font-semibold text-neutral-800 dark:text-white">
                                    {t.name}
                                </div>
                                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                                    {t.title}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper >
    );
}