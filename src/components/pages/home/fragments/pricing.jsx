"use client";
import { useState } from "react";
import { PRICING_DATA } from "@/constants/pricing";
import { AccentText } from "@/components/ui/accent-text";
import PricingCard from "@/components/global/pricing-card";
import SectionWrapper from "@/components/global/section-wrapper";
import TrialModal from "@/components/global/trial-modal";
import { cn } from "@/lib/utils";

export default function PricingSection() {
    const [billing, setBilling] = useState("monthly");
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);

    const handleSelectPlan = (plan) => {
        setSelectedPlan(plan);
        setModalOpen(true);
    };

    return (
        <div id="pricing" className="scroll-mt-6">
            <SectionWrapper
                title={
                    <>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-6">
                            Simple, transparent <AccentText>pricing</AccentText>
                        </h2>
                        <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-6 max-w-2xl mx-auto">
                            Choose the right plan for your team size. Start with a 7-day trial at just ₹9 — no hidden fees.
                        </p>

                        {/* 7-Day Trial at ₹9 Highlight Banner */}
                        <div className="mb-8 flex justify-center">
                            <button
                                type="button"
                                onClick={() =>
                                    handleSelectPlan({
                                        id: "trial-9",
                                        title: "7-Day Trial",
                                        trialPrice: 9,
                                        trialDays: 7,
                                    })
                                }
                                className="inline-flex flex-wrap items-center justify-center gap-2.5 px-5 py-2.5 rounded-md bg-primary text-white text-sm font-bold shadow-lg shadow-primary/25 hover:bg-[#d8573a] transition-all cursor-pointer"
                            >
                                <span>Start 7-Day Trial at just ₹9</span>
                                <span className="px-2 py-0.5 rounded-sm bg-white/20 text-xs font-extrabold">
                                    Full Access
                                </span>
                            </button>
                        </div>

                        {/* Monthly / Annual Billing Toggle */}
                        <div className="inline-flex items-center p-1 rounded-md bg-neutral-100 dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 mb-6">
                            <button
                                type="button"
                                onClick={() => setBilling("monthly")}
                                className={cn(
                                    "px-5 py-2 rounded-md text-sm font-semibold transition-all cursor-pointer",
                                    billing === "monthly"
                                        ? "bg-white dark:bg-zinc-800 text-neutral-900 dark:text-white shadow-sm"
                                        : "text-neutral-600 dark:text-neutral-400"
                                )}
                            >
                                Monthly
                            </button>
                            <button
                                type="button"
                                onClick={() => setBilling("annual")}
                                className={cn(
                                    "px-5 py-2 rounded-md text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer",
                                    billing === "annual"
                                        ? "bg-white dark:bg-zinc-800 text-neutral-900 dark:text-white shadow-sm"
                                        : "text-neutral-600 dark:text-neutral-400"
                                )}
                            >
                                <span>Annual</span>
                                <span className="text-[11px] font-bold bg-primary/15 text-primary px-2 py-0.5 rounded-sm">
                                    Save 20%
                                </span>
                            </button>
                        </div>
                    </>
                }
            >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto items-center">
                    {PRICING_DATA.map((plan, index) => (
                        <PricingCard
                            key={plan.id}
                            plan={plan}
                            index={index}
                            billing={billing}
                            onSelect={handleSelectPlan}
                        />
                    ))}
                </div>
            </SectionWrapper>

            <TrialModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                selectedPlan={selectedPlan}
                billing={billing}
            />
        </div>
    );
}
