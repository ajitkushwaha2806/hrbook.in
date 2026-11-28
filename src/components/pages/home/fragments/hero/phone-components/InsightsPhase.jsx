import { cn } from "@/lib/utils";
import { TrendingUp, Award } from "lucide-react";

export const InsightsPhase = ({ isActive }) => {
    const bars = [78, 86, 92, 88, 95, 97];
    const months = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];

    return (
        <div
            className={cn(
                "absolute inset-0 flex flex-col justify-between pt-11 pb-5 px-4 transition-all duration-700",
                isActive ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-95 pointer-events-none"
            )}
        >
            <div>
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                            Workforce Insights
                        </h3>
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400">On-Time Rate: 97.4%</p>
                    </div>
                    <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-primary" />
                    </div>
                </div>

                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md p-4 shadow-sm">
                    <div className="flex items-end justify-between h-28 gap-2 pt-2">
                        {bars.map((val, i) => (
                            <div key={months[i]} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                                <div
                                    className="w-full rounded-t-md bg-gradient-to-t from-primary to-[#f59781] transition-all duration-500"
                                    style={{ height: `${val}%` }}
                                />
                                <span className="text-[10px] font-medium text-zinc-500">{months[i]}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md p-3 flex items-center gap-3 shadow-xs">
                <div className="w-9 h-9 rounded-md bg-amber-500/15 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                    <div className="text-xs font-bold text-zinc-900 dark:text-white">
                        +18% Punctuality Boost
                    </div>
                    <div className="text-[10px] text-zinc-500 dark:text-zinc-400">
                        Across 4 branch locations
                    </div>
                </div>
            </div>
        </div>
    );
};

