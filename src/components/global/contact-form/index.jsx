"use client";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        topic: "Book a Live Demo",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim()) return;
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="max-w-3xl mx-auto mt-12 rounded-md border border-emerald-500/30 bg-emerald-500/5 p-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-md bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                    Request Received, {form.name}!
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Our HRBook.in onboarding specialist will reach out to{" "}
                    <span className="font-semibold text-primary">{form.email}</span> within 2 business hours.
                </p>
                <button
                    type="button"
                    onClick={() => {
                        setSubmitted(false);
                        setForm({ name: "", email: "", phone: "", company: "", topic: "Book a Live Demo", message: "" });
                    }}
                    className="mt-2 px-5 py-2 rounded-md bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors cursor-pointer"
                >
                    Send Another Message
                </button>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-3xl mx-auto mt-12 rounded-md border border-neutral-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 backdrop-blur-lg p-6 md:p-8 shadow-lg space-y-5"
        >
            <div className="text-left">
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                    Book a Live Demo or Send a Message
                </h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                    Tell us about your team and we&apos;ll tailor a walkthrough for you.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                        Full Name *
                    </label>
                    <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Rahul Verma"
                        className="w-full px-3.5 py-2.5 rounded-md border border-neutral-200 dark:border-zinc-700 bg-neutral-50 dark:bg-zinc-800/60 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                        Work Email *
                    </label>
                    <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="rahul@company.in"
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
                <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                        Topic
                    </label>
                    <select
                        value={form.topic}
                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-md border border-neutral-200 dark:border-zinc-700 bg-neutral-50 dark:bg-zinc-800/60 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                        <option value="Book a Live Demo">Book a Live Demo</option>
                        <option value="Pricing & Custom Plan">Pricing &amp; Custom Plan</option>
                        <option value="Biometric Integration">Biometric Integration</option>
                        <option value="Technical Support">Technical Support</option>
                    </select>
                </div>
            </div>

            <div className="text-left">
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                    Message
                </label>
                <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your team size, number of branches, or any questions..."
                    className="w-full px-3.5 py-2.5 rounded-md border border-neutral-200 dark:border-zinc-700 bg-neutral-50 dark:bg-zinc-800/60 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
            </div>

            <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3 rounded-md bg-primary hover:bg-primary/90 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-primary/25 transition-all cursor-pointer"
            >
                <Send className="w-4 h-4" />
                <span>Submit Request</span>
            </button>
        </form>
    );
}

