"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Play,
    Pause,
    X,
    ChevronLeft,
    ChevronRight,
    Clock,
    MapPin,
    CalendarCheck,
    IndianRupee,
    UserPlus,
    CheckCircle2,
} from "lucide-react";
import SectionWrapper from "@/components/global/section-wrapper";
import { AccentText } from "@/components/ui/accent-text";

const REELS = [
    {
        id: "setup",
        tag: "Getting Started",
        duration: "0:45",
        title: "5-Minute Company & Shift Setup",
        subtitle: "Import staff via Excel & set office geo-fence",
        icon: UserPlus,
        gradient: "from-zinc-900 via-zinc-900 to-[#ec694b]/30",
        steps: [
            { time: "0:00", caption: "Upload your employee sheet in 1 click" },
            { time: "0:15", caption: "Drop a pin for your office 50m geo-fence" },
            { time: "0:30", caption: "Assign morning & rotational shifts" },
        ],
    },
    {
        id: "attendance",
        tag: "Attendance",
        duration: "0:38",
        title: "GPS & Selfie Punch-In Demo",
        subtitle: "How HRBook prevents buddy punching",
        icon: MapPin,
        gradient: "from-zinc-900 via-zinc-900 to-emerald-500/25",
        steps: [
            { time: "0:00", caption: "Staff opens HRBook app inside office radius" },
            { time: "0:14", caption: "Quick live selfie verifies identity & timestamp" },
            { time: "0:28", caption: "Manager sees live attendance on dashboard" },
        ],
    },
    {
        id: "leaves",
        tag: "Leave & Shifts",
        duration: "0:42",
        title: "1-Tap Leave & Roster Sync",
        subtitle: "Approve requests & auto-update balances",
        icon: CalendarCheck,
        gradient: "from-zinc-900 via-zinc-900 to-amber-500/25",
        steps: [
            { time: "0:00", caption: "Employee applies for Casual/Sick leave in app" },
            { time: "0:16", caption: "Manager gets instant alert & taps Approve" },
            { time: "0:30", caption: "Shift roster & leave balance update automatically" },
        ],
    },
    {
        id: "payroll",
        tag: "Payroll",
        duration: "0:55",
        title: "Run 1-Click Monthly Payroll",
        subtitle: "PF, ESI, PT, TDS & PDF payslips ready",
        icon: IndianRupee,
        gradient: "from-zinc-900 via-zinc-900 to-[#ec694b]/35",
        steps: [
            { time: "0:00", caption: "Working days, late marks & overtime auto-sync" },
            { time: "0:20", caption: "Verify PF, ESI & TDS deductions in seconds" },
            { time: "0:40", caption: "Disburse salaries & send PDF slips to all staff" },
        ],
    },
];

export default function ReelsTutorialSection() {
    const [activeIndex, setActiveIndex] = useState(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const [stepIndex, setStepIndex] = useState(0);

    const activeReel = activeIndex !== null ? REELS[activeIndex] : null;

    useEffect(() => {
        if (activeIndex === null || !isPlaying) return;
        const timer = setInterval(() => {
            setStepIndex((prev) => {
                if (prev + 1 < REELS[activeIndex].steps.length) {
                    return prev + 1;
                }
                setActiveIndex((idx) => (idx + 1) % REELS.length);
                return 0;
            });
        }, 2600);
        return () => clearInterval(timer);
    }, [activeIndex, isPlaying]);

    const openReel = (idx) => {
        setActiveIndex(idx);
        setStepIndex(0);
        setIsPlaying(true);
    };

    const goPrev = () => {
        setActiveIndex((idx) => (idx - 1 + REELS.length) % REELS.length);
        setStepIndex(0);
        setIsPlaying(true);
    };

    const goNext = () => {
        setActiveIndex((idx) => (idx + 1) % REELS.length);
        setStepIndex(0);
        setIsPlaying(true);
    };

    return (
        <SectionWrapper
            id="tutorials"
            title={
                <div className="mx-auto mb-10 max-w-3xl text-center">
                    <span className="inline-flex items-center rounded-sm bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary mb-4">
                        Quick Video Reels
                    </span>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-4">
                        Learn HRBook in <AccentText>60-sec reels</AccentText>
                    </h2>
                    <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400">
                        Short, vertical step-by-step walkthroughs — tap any reel to watch how teams automate attendance and payroll.
                    </p>
                </div>
            }
        >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 max-w-6xl mx-auto">
                {REELS.map((reel, idx) => {
                    const Icon = reel.icon;
                    return (
                        <motion.button
                            key={reel.id}
                            type="button"
                            onClick={() => openReel(idx)}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.4, delay: idx * 0.08 }}
                            whileHover={{ y: -4 }}
                            className="group relative aspect-[9/16] w-full rounded-md overflow-hidden border border-neutral-200 dark:border-zinc-800 bg-zinc-900 text-left shadow-md hover:shadow-xl hover:border-primary/60 transition-all cursor-pointer flex flex-col justify-between p-3.5 sm:p-5"
                        >
                            {/* Gradient Backdrop */}
                            <div className={`absolute inset-0 bg-gradient-to-b ${reel.gradient}`} />
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_55%)]" />

                            {/* Top Bar: Tag + Duration */}
                            <div className="relative z-10 flex items-center justify-between gap-2 w-full">
                                <span className="text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-sm bg-white/10 text-white backdrop-blur-sm border border-white/15 truncate">
                                    {reel.tag}
                                </span>
                                <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-medium text-zinc-300 bg-black/40 px-2 py-0.5 rounded-sm shrink-0">
                                    <Clock className="w-3 h-3 text-primary" />
                                    {reel.duration}
                                </span>
                            </div>

                            {/* Center Play Trigger & Feature Icon */}
                            <div className="relative z-10 flex flex-col items-center justify-center my-auto gap-3">
                                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-md bg-primary/95 text-white flex items-center justify-center shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform duration-300">
                                    <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
                                </div>
                                <div className="inline-flex items-center gap-1.5 text-[11px] text-zinc-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-sm">
                                    <Icon className="w-3.5 h-3.5 text-primary shrink-0" />
                                    <span className="hidden sm:inline">Watch Reel</span>
                                </div>
                            </div>

                            {/* Bottom Caption */}
                            <div className="relative z-10 space-y-1">
                                <h3 className="text-xs sm:text-base font-bold text-white leading-snug line-clamp-2">
                                    {reel.title}
                                </h3>
                                <p className="text-[11px] sm:text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                                    {reel.subtitle}
                                </p>
                            </div>
                        </motion.button>
                    );
                })}
            </div>

            {/* Interactive Vertical 9:16 Reel Player Modal */}
            <AnimatePresence>
                {activeReel && (
                    <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setActiveIndex(null)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 16 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 16 }}
                            transition={{ duration: 0.2 }}
                            className="relative z-10 w-full max-w-[360px] aspect-[9/16] max-h-[88vh] rounded-md overflow-hidden bg-zinc-950 border border-zinc-800 shadow-2xl flex flex-col justify-between p-5"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-b ${activeReel.gradient}`} />

                            {/* Reel Story Progress Bars */}
                            <div className="relative z-10 space-y-3">
                                <div className="grid grid-cols-3 gap-1.5">
                                    {activeReel.steps.map((s, i) => (
                                        <button
                                            key={s.time}
                                            type="button"
                                            onClick={() => setStepIndex(i)}
                                            aria-label={`Jump to step ${i + 1}`}
                                            className="h-1 rounded-sm bg-white/20 overflow-hidden cursor-pointer"
                                        >
                                            <div
                                                className={`h-full transition-all duration-300 ${
                                                    i <= stepIndex ? "w-full bg-primary" : "w-0 bg-primary"
                                                }`}
                                            />
                                        </button>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2 min-w-0">
                                        <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-primary text-white">
                                            {activeReel.tag}
                                        </span>
                                        <span className="text-xs text-zinc-300 font-medium">
                                            {activeReel.duration}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => setIsPlaying((p) => !p)}
                                            className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                                            aria-label={isPlaying ? "Pause reel" : "Play reel"}
                                        >
                                            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setActiveIndex(null)}
                                            className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                                            aria-label="Close reel"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Center Animated Reel Step Preview */}
                            <div className="relative z-10 my-auto space-y-4">
                                <div className="rounded-md bg-zinc-900/90 border border-zinc-800 p-4 shadow-lg space-y-3">
                                    <div className="flex items-center justify-between text-xs text-zinc-400">
                                        <span>Step {stepIndex + 1} of {activeReel.steps.length}</span>
                                        <span className="font-mono text-primary">{activeReel.steps[stepIndex].time}</span>
                                    </div>
                                    <p className="text-base sm:text-lg font-bold text-white leading-snug">
                                        {activeReel.steps[stepIndex].caption}
                                    </p>
                                    <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                                        <span>Live in HRBook.in app</span>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Reel Title & Prev/Next Controls */}
                            <div className="relative z-10 space-y-3">
                                <div>
                                    <h4 className="text-base font-bold text-white">{activeReel.title}</h4>
                                    <p className="text-xs text-zinc-300">{activeReel.subtitle}</p>
                                </div>
                                <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                                    <button
                                        type="button"
                                        onClick={goPrev}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer"
                                    >
                                        <ChevronLeft className="w-4 h-4" />
                                        <span>Prev Reel</span>
                                    </button>
                                    <span className="text-[11px] text-zinc-400 font-medium">
                                        {activeIndex + 1} / {REELS.length}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={goNext}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-primary hover:bg-primary/90 text-white text-xs font-semibold transition-colors cursor-pointer"
                                    >
                                        <span>Next Reel</span>
                                        <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </SectionWrapper>
    );
}
