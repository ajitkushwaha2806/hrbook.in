import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { MapPin, Camera, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const CheckInPhase = ({ isActive }) => {
    const [verified, setVerified] = useState(false);

    useEffect(() => {
        if (!isActive) {
            const reset = setTimeout(() => setVerified(false), 0);
            return () => clearTimeout(reset);
        }
        const t = setTimeout(() => setVerified(true), 1100);
        return () => clearTimeout(t);
    }, [isActive]);

    return (
        <div
            className={cn(
                "absolute inset-0 flex flex-col items-center justify-between pt-12 pb-6 px-5 transition-all duration-700",
                isActive ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-95 pointer-events-none"
            )}
        >
            <div className="text-center">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-1 rounded-sm">
                    HRBook Mobile
                </span>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mt-3">
                    Selfie &amp; GPS Punch
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Geo-fenced 50m radius • HQ Office
                </p>
            </div>

            <div className="relative flex flex-col items-center">
                <div className="relative w-40 h-40 rounded-md border-2 border-dashed border-primary/50 bg-primary/5 flex items-center justify-center overflow-hidden">
                    <div className="w-20 h-20 rounded-md bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 flex items-center justify-center">
                        <Camera className="w-9 h-9 text-primary" />
                    </div>
                    <div className="absolute top-0 left-0 w-5 h-5 border-t-4 border-l-4 border-primary rounded-tl-md" />
                    <div className="absolute top-0 right-0 w-5 h-5 border-t-4 border-r-4 border-primary rounded-tr-md" />
                    <div className="absolute bottom-0 left-0 w-5 h-5 border-b-4 border-l-4 border-primary rounded-bl-md" />
                    <div className="absolute bottom-0 right-0 w-5 h-5 border-b-4 border-r-4 border-primary rounded-br-md" />
                </div>

                <AnimatePresence>
                    {verified && (
                        <motion.div
                            initial={{ opacity: 0, y: 12, scale: 0.85 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 12, scale: 0.85 }}
                            className="mt-4 flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 px-3.5 py-2 rounded-md text-xs font-semibold"
                        >
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>Checked in at 09:02 AM</span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md p-3 flex items-center gap-2.5 shadow-sm">
                <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-primary" />
                </div>
                <div className="min-w-0">
                    <div className="text-xs font-bold text-zinc-800 dark:text-zinc-100 truncate">
                        Koramangala, Bengaluru
                    </div>
                    <div className="text-[10px] text-zinc-500 dark:text-zinc-400">
                        Face &amp; Location Verified
                    </div>
                </div>
            </div>
        </div>
    );
};

