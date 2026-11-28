"use client";
import { motion } from "framer-motion";
import { UserPlus, Fingerprint, Banknote, ArrowRight } from "lucide-react";
import SectionWrapper from "@/components/global/section-wrapper";
import { AccentText } from "@/components/ui/accent-text";
import Button from "@/components/global/button";

const STEPS = [
    {
        step: "01",
        icon: UserPlus,
        title: "Add Your Team & Shifts",
        description:
            "Import employees via Excel in seconds, set office geo-fences or biometric devices, and assign shift timings.",
    },
    {
        step: "02",
        icon: Fingerprint,
        title: "Track Live Attendance",
        description:
            "Staff punch in with a quick selfie or biometric scan. Late marks, overtime, and leave balances update in real time.",
    },
    {
        step: "03",
        icon: Banknote,
        title: "Run 1-Click Payroll",
        description:
            "Attendance hours flow straight into payroll. Generate compliant salary slips, PF/ESI reports, and bank payout files.",
    },
];

export default function WorkflowSection() {
    return (
        <SectionWrapper
            id="workflow"
            title={
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <span className="inline-flex items-center rounded-md bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary mb-4">
                        How HRBook Works
                    </span>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-4">
                        From punch-in to <AccentText>payroll</AccentText> in 3 steps
                    </h2>
                    <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400">
                        Go live with your entire workforce in under 5 minutes — zero complex IT setup required.
                    </p>
                </div>
            }
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                    {STEPS.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={item.step}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-60px" }}
                                transition={{ duration: 0.45, delay: idx * 0.12 }}
                                className="relative rounded-md border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-zinc-900/60 backdrop-blur-lg p-7 shadow-sm"
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <div className="w-12 h-12 rounded-md bg-primary/10 text-primary flex items-center justify-center">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <span className="text-3xl font-black text-neutral-200 dark:text-zinc-800 select-none">
                                        {item.step}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                                    {item.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* High-converting CTA Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5 }}
                    className="relative overflow-hidden mt-10 sm:mt-12 rounded-md bg-gradient-to-br from-neutral-900 via-zinc-900 to-zinc-800 dark:from-zinc-900 dark:to-zinc-950 border border-neutral-800 p-6 sm:p-8 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left shadow-xl"
                >
                    <div className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 bg-primary/20 blur-3xl" />

                    <div className="relative z-10 max-w-xl">
                        <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-primary bg-primary/15 border border-primary/25 px-2.5 py-1 rounded-sm mb-3">
                            Setup in 5 minutes
                        </span>
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-snug mb-2">
                            Ready to automate your attendance &amp; payroll?
                        </h3>
                        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                            Join 1,200+ Indian businesses saving 15+ hours every month with HRBook.in.
                        </p>
                    </div>

                    <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
                        <Button
                            text="Start Free Trial"
                            variant="primary"
                            size="md"
                            href="#pricing"
                            icon={{ icon: ArrowRight, position: "end" }}
                            className="w-full sm:w-auto rounded-md font-semibold shadow-lg shadow-primary/30 justify-center whitespace-nowrap px-6 py-3 text-sm sm:text-base"
                        />
                        <Button
                            text="Book a Demo"
                            variant="secondary"
                            size="md"
                            href="/contact"
                            className="w-full sm:w-auto rounded-md font-semibold bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700 justify-center whitespace-nowrap px-6 py-3 text-sm sm:text-base"
                        />
                    </div>
                </motion.div>
            </div>
        </SectionWrapper>
    );
}

