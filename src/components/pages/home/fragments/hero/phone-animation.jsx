"use client";
import { useState, useEffect } from "react";
import { CheckInPhase } from "./phone-components/CheckInPhase";
import { AttendancePhase } from "./phone-components/AttendancePhase";
import { LeavePhase } from "./phone-components/LeavePhase";
import { PayrollPhase } from "./phone-components/PayrollPhase";
import { InsightsPhase } from "./phone-components/InsightsPhase";

const PHASE_LABELS = [
    "GPS & Selfie Check-In",
    "Live Team Roster",
    "1-Tap Leave Approval",
    "Auto Payroll Slip",
    "Attendance Insights",
];

const DURATIONS = [3200, 3800, 3800, 3800, 3800];

export const PhoneAnimation = () => {
    const [phase, setPhase] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (paused) return;
        const timeout = setTimeout(() => {
            setPhase((prev) => (prev + 1) % DURATIONS.length);
        }, DURATIONS[phase]);

        return () => clearTimeout(timeout);
    }, [phase, paused]);

    return (
        <div
            className="w-full flex flex-col items-center gap-4"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            <div className="relative w-full max-w-[320px] sm:max-w-[350px] lg:max-w-[365px] aspect-[9/18] bg-white dark:bg-zinc-950 rounded-md border-[8px] border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-visible mx-auto">
                {/* Phone Notch/Dynamic Island */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-zinc-200 dark:bg-zinc-800 rounded-b-md z-50 flex items-center justify-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-900/20 dark:bg-black/40" />
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-900/20 dark:bg-black/40" />
                </div>

                {/* Screen Content Wrapper */}
                <div className="relative w-full h-full rounded-md overflow-hidden bg-zinc-50 dark:bg-zinc-950">
                    <CheckInPhase isActive={phase === 0} />
                    <AttendancePhase isActive={phase === 1} />
                    <LeavePhase isActive={phase === 2} />
                    <PayrollPhase isActive={phase === 3} />
                    <InsightsPhase isActive={phase === 4} />
                </div>

                {/* Hardware Buttons */}
                <div className="absolute top-24 -left-[11px] w-1 h-12 bg-zinc-300 dark:bg-zinc-700 rounded-l-md" />
                <div className="absolute top-40 -left-[11px] w-1 h-12 bg-zinc-300 dark:bg-zinc-700 rounded-l-md" />
                <div className="absolute top-32 -right-[11px] w-1 h-16 bg-zinc-300 dark:bg-zinc-700 rounded-r-md" />
            </div>

            {/* Interactive Phase Dots */}
            <div className="max-w-full flex items-center justify-center gap-2 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md px-3 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 shadow-sm">
                {PHASE_LABELS.map((label, idx) => (
                    <button
                        key={label}
                        type="button"
                        onClick={() => setPhase(idx)}
                        title={label}
                        aria-label={label}
                        className={`h-2 rounded-sm transition-all duration-300 cursor-pointer shrink-0 ${
                            phase === idx
                                ? "w-5 bg-primary"
                                : "w-2 bg-zinc-300 dark:bg-zinc-700 hover:bg-primary/50"
                        }`}
                    />
                ))}
                <span className="ml-1 text-[11px] font-semibold text-zinc-600 dark:text-zinc-300 truncate">
                    {PHASE_LABELS[phase]}
                </span>
            </div>
        </div>
    );
};
