import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { IndianRupee, CheckCircle2, Check } from "lucide-react";

export const PayrollPhase = ({ isActive }) => {
    const [disbursed, setDisbursed] = useState(false);

    useEffect(() => {
        if (!isActive) {
            const reset = setTimeout(() => setDisbursed(false), 0);
            return () => clearTimeout(reset);
        }
        const t = setTimeout(() => setDisbursed(true), 1600);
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
                            1-Click Payroll
                        </h3>
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400">November Cycle • 43 Staff</p>
                    </div>
                    <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                        <IndianRupee className="w-4 h-4 text-primary" />
                    </div>
                </div>

                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md p-3.5 shadow-sm space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[11px] text-zinc-500 whitespace-nowrap">Total Net Payout</span>
                        <span className="text-lg font-extrabold text-zinc-900 dark:text-white whitespace-nowrap">
                            ₹14,82,400
                        </span>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[11px]">
                        <div className="flex justify-between">
                            <span className="text-zinc-500">Working Days Synced</span>
                            <span className="font-semibold text-zinc-800 dark:text-zinc-200">26 / 26 Days</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-zinc-500">Overtime Added</span>
                            <span className="font-semibold text-emerald-600">+₹42,800</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-zinc-500">PF, ESI &amp; TDS</span>
                            <span className="font-semibold text-zinc-800 dark:text-zinc-200">Auto-Calculated</span>
                        </div>
                    </div>

                    <div className="pt-1">
                        {disbursed ? (
                            <div className="w-full py-2 px-3 rounded-md bg-emerald-500 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-sm whitespace-nowrap">
                                <Check className="w-3.5 h-3.5 shrink-0" />
                                <span>43 Payslips Sent!</span>
                            </div>
                        ) : (
                            <button
                                type="button"
                                onClick={() => setDisbursed(true)}
                                className="w-full py-2 px-3 rounded-md bg-primary hover:bg-primary/90 text-white text-[11px] font-bold text-center shadow-md shadow-primary/25 transition-colors cursor-pointer whitespace-nowrap"
                            >
                                Disburse Salaries &amp; Slips
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 py-2 rounded-md whitespace-nowrap">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Zero manual Excel sheets</span>
            </div>
        </div>
    );
};
