import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { CalendarDays, Check, X } from "lucide-react";

export const LeavePhase = ({ isActive }) => {
    const [status, setStatus] = useState("pending"); // "pending" | "approved" | "declined"

    useEffect(() => {
        if (!isActive) {
            const reset = setTimeout(() => setStatus("pending"), 0);
            return () => clearTimeout(reset);
        }
        const t = setTimeout(() => setStatus("approved"), 1400);
        return () => clearTimeout(t);
    }, [isActive]);

    return (
        <div
            className={cn(
                "absolute inset-0 flex flex-col justify-between pt-11 pb-5 px-4 transition-all duration-700",
                isActive ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-95 pointer-events-none"
            )}
        >
            <div>
                <div className="flex items-center justify-between mb-3.5">
                    <div>
                        <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                            Leave Approvals
                        </h3>
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                            {status === "pending" ? "1 pending request" : "All caught up"}
                        </p>
                    </div>
                    <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                        <CalendarDays className="w-4 h-4 text-primary" />
                    </div>
                </div>

                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md p-3.5 shadow-sm space-y-3">
                    <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                            <div className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                                Priya Nair
                            </div>
                            <div className="text-[10px] text-zinc-500 whitespace-nowrap">
                                Casual Leave • 2 Days
                            </div>
                        </div>
                        <span className="text-[10px] font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded-sm whitespace-nowrap shrink-0">
                            CL Bal: 6
                        </span>
                    </div>

                    <div className="bg-zinc-50 dark:bg-zinc-800/60 rounded-md p-2.5 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                        &ldquo;Family function out of town. Handover completed with Rohit.&rdquo;
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-medium text-zinc-500">
                        <span>28 Nov – 29 Nov</span>
                        <span>Thu – Fri</span>
                    </div>

                    <div className="pt-0.5">
                        {status === "approved" ? (
                            <div className="w-full py-2 px-3 rounded-md bg-emerald-500 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-sm whitespace-nowrap">
                                <Check className="w-3.5 h-3.5 shrink-0" />
                                <span>Approved &amp; Synced</span>
                            </div>
                        ) : status === "declined" ? (
                            <div className="w-full py-2 px-3 rounded-md bg-rose-500 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-sm whitespace-nowrap">
                                <X className="w-3.5 h-3.5 shrink-0" />
                                <span>Request Declined</span>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    onClick={() => setStatus("declined")}
                                    className="py-2 rounded-md bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs font-semibold text-center transition-colors cursor-pointer"
                                >
                                    Decline
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setStatus("approved")}
                                    className="py-2 rounded-md bg-primary hover:bg-primary/90 text-white text-xs font-semibold text-center transition-colors cursor-pointer"
                                >
                                    Approve
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-md px-3 py-2 text-[11px] text-zinc-600 dark:text-zinc-300 text-center leading-snug">
                Auto-updates leave balance &amp; shift roster
            </div>
        </div>
    );
};
