"use client";
import { motion } from "framer-motion";
import {
    MapPin,
    CalendarClock,
    CalendarCheck,
    IndianRupee,
    Building2,
    Smartphone,
} from "lucide-react";
import SectionWrapper from "@/components/global/section-wrapper";
import { AccentText } from "@/components/ui/accent-text";

const FEATURES = [
    {
        icon: MapPin,
        title: "Geo-Fenced Selfie & Biometric Punch",
        description:
            "Eliminate buddy punching with AI selfie verification, GPS radius locks, and seamless biometric device sync.",
        badge: "Zero Proxy",
    },
    {
        icon: CalendarClock,
        title: "Smart Shift & Roster Planner",
        description:
            "Assign fixed, rotational, or split shifts across branches. Configure grace periods, half-day rules, and overtime automatically.",
        badge: "Flexible",
    },
    {
        icon: CalendarCheck,
        title: "1-Tap Leave & Comp-Offs",
        description:
            "Custom leave types, carry-forward balances, and instant manager approvals via mobile or web — synced directly to attendance.",
        badge: "Instant",
    },
    {
        icon: IndianRupee,
        title: "Automated Payroll & Compliance",
        description:
            "Run error-free monthly payroll in 5 minutes with built-in PF, ESI, PT, TDS deductions and downloadable PDF payslips.",
        badge: "Statutory Ready",
    },
    {
        icon: Building2,
        title: "Multi-Branch & Field Tracking",
        description:
            "Monitor headcount across offices, stores, warehouses, and remote field staff from a single live command center.",
        badge: "Real-Time",
    },
    {
        icon: Smartphone,
        title: "Employee Self-Service App",
        description:
            "Empower staff to check attendance logs, request leaves, claim reimbursements, and download Form 16 or salary slips.",
        badge: "iOS & Android",
    },
];

export default function FeaturesSection() {
    return (
        <SectionWrapper
            id="features"
            title={
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <span className="inline-flex items-center rounded-md bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary mb-4">
                        Everything You Need
                    </span>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-4">
                        Built for modern <AccentText>HR teams</AccentText>
                    </h2>
                    <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400">
                        Replace messy spreadsheets and manual registers with one unified platform for attendance, shifts, leaves, and payroll.
                    </p>
                </div>
            }
        >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {FEATURES.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.4, delay: index * 0.08 }}
                            whileHover={{ y: -4 }}
                            className="group relative rounded-md border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-zinc-900/60 backdrop-blur-lg p-7 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300"
                        >
                            <div className="flex items-center justify-between mb-5">
                                <div className="w-12 h-12 rounded-md bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <Icon className="w-6 h-6" />
                                </div>
                                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-sm bg-neutral-100 dark:bg-zinc-800 text-neutral-600 dark:text-neutral-300">
                                    {feature.badge}
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    );
                })}
            </div>
        </SectionWrapper>
    );
}

