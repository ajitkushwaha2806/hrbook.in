"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Sparkles, ArrowRight } from "lucide-react";

export default function TrialModal({ isOpen, onClose, selectedPlan = null, billing = "monthly" }) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        teamSize: "1-25",
    });
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            const t = setTimeout(() => setSubmitted(false), 200);
            return () => clearTimeout(t);
        }
    }, [isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim() || !form.company.trim()) return;
        setSubmitted(true);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 16 }}
                        transition={{ duration: 0.2 }}
                        className="relative z-10 w-full max-w-md rounded-md bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 shadow-2xl overflow-hidden"
                    >
                        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100 dark:border-zinc-800">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-md bg-primary/10 text-primary flex items-center justify-center">
                                    <Sparkles className="w-4 h-4" />
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                                        Start Your 14-Day Free Trial
                                    </h3>
                                    {selectedPlan && (
                                        <p className="text-xs text-primary font-medium">
                                            {selectedPlan.title} Plan • {billing === "annual" ? "Annual (20% off)" : "Monthly"}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                className="p-1.5 rounded-md text-neutral-500 hover:bg-neutral-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                                aria-label="Close modal"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {submitted ? (
                            <div className="p-8 text-center space-y-4">
                                <div className="w-14 h-14 rounded-md bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto">
                                    <CheckCircle2 className="w-8 h-8" />
                                </div>
                                <h4 className="text-xl font-extrabold text-neutral-900 dark:text-white">
                                    Welcome to HRBook.in, {form.name}!
                                </h4>
                                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                                    We&apos;ve set up your 14-day free trial workspace for{" "}
                                    <span className="font-semibold text-neutral-900 dark:text-white">{form.company}</span>.
                                    Check <span className="font-semibold text-primary">{form.email}</span> for your login link and onboarding guide.
                                </p>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="w-full py-3 rounded-md bg-primary text-white font-semibold hover:bg-primary/90 transition-colors cursor-pointer"
                                >
                                    Done
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                                <div>
                                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        placeholder="e.g. Ananya Sharma"
                                        className="w-full px-3.5 py-2.5 rounded-md border border-neutral-200 dark:border-zinc-700 bg-neutral-50 dark:bg-zinc-800/60 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                                            Work Email *
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            placeholder="you@company.in"
                                            className="w-full px-3.5 py-2.5 rounded-md border border-neutral-200 dark:border-zinc-700 bg-neutral-50 dark:bg-zinc-800/60 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            value={form.phone}
                                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                            placeholder="+91 98765 43210"
                                            className="w-full px-3.5 py-2.5 rounded-md border border-neutral-200 dark:border-zinc-700 bg-neutral-50 dark:bg-zinc-800/60 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                                            Company Name *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={form.company}
                                            onChange={(e) => setForm({ ...form, company: e.target.value })}
                                            placeholder="e.g. Acme Tech Pvt Ltd"
                                            className="w-full px-3.5 py-2.5 rounded-md border border-neutral-200 dark:border-zinc-700 bg-neutral-50 dark:bg-zinc-800/60 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                                            Team Size
                                        </label>
                                        <select
                                            value={form.teamSize}
                                            onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
                                            className="w-full px-3.5 py-2.5 rounded-md border border-neutral-200 dark:border-zinc-700 bg-neutral-50 dark:bg-zinc-800/60 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                                        >
                                            <option value="1-25">1 – 25 employees</option>
                                            <option value="26-100">26 – 100 employees</option>
                                            <option value="101-500">101 – 500 employees</option>
                                            <option value="500+">500+ employees</option>
                                        </select>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3 rounded-md bg-primary hover:bg-primary/90 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/25 transition-all cursor-pointer"
                                >
                                    <span>Create Free Workspace</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                                <p className="text-[11px] text-center text-neutral-500">
                                    No credit card required • Cancel anytime
                                </p>
                            </form>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}

