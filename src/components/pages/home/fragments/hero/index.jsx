"use client";
import { cn } from "@/lib/utils";
import Button from "@/components/global/button";
import { PhoneAnimation } from "./phone-animation";
import { ArrowRight, PlayCircle, CheckCircle2, Users, Clock, ShieldCheck } from "lucide-react";
import { AccentText } from "@/components/ui/accent-text";
import { GridPattern } from "@/components/ui/grid-pattern";

export const Hero = () => {
    return (
        <section className="relative w-full min-h-[88vh] flex items-center justify-center pt-32 sm:pt-36 md:pt-40 pb-14 md:pb-20 overflow-hidden">
            <GridPattern
                width={40}
                height={40}
                x={-1}
                y={-1}
                strokeDasharray={"4 2"}
                className={cn(
                    "absolute inset-0 h-full w-full stroke-gray-300/40 fill-gray-300/40 dark:stroke-gray-800/60 dark:fill-gray-800/60 z-0",
                    "[mask-image:linear-gradient(to_bottom,white,transparent_90%)]",
                )}
            />

            {/* Subtle ambient glow */}
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[42rem] rounded-full bg-primary/10 blur-3xl z-0" />

            <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                        <span className="inline-flex items-center gap-2 rounded-md bg-primary/10 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-primary ring-1 ring-inset ring-primary/20 whitespace-nowrap">
                            <span className="h-2 w-2 rounded-full bg-primary animate-pulse shrink-0" />
                            Smart HR &amp; Attendance for India
                        </span>
                    </div>

                    <h1 className="mt-5 sm:mt-7 pb-1 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
                        <div className="text-[2.15rem] sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.16] text-gray-900 dark:text-white">
                            Track Every <span className="text-primary">Shift</span> &amp;{" "}
                            <AccentText>Attendance</AccentText>{" "}
                            Effortlessly.
                        </div>
                    </h1>

                    <p className="mt-4 sm:mt-6 text-[15px] sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
                        GPS &amp; selfie check-ins, automated shift rosters, instant leave approvals, and one-click payroll — built for fast-growing Indian teams.
                    </p>

                    <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500">
                        <Button
                            text="Start Free Trial"
                            variant="primary"
                            size="lg"
                            href="#pricing"
                            icon={{ icon: ArrowRight, position: "end" }}
                            className="w-full sm:w-auto font-semibold rounded-md shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all flex justify-center px-6 sm:px-8 text-sm sm:text-base whitespace-nowrap"
                        />
                        <Button
                            text="Book a Live Demo"
                            variant="secondary"
                            size="lg"
                            href="/contact"
                            icon={{ icon: PlayCircle, position: "start" }}
                            className="w-full sm:w-auto font-medium rounded-md bg-white dark:bg-zinc-900 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex justify-center px-6 sm:px-8 text-sm sm:text-base whitespace-nowrap"
                        />
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                            <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                            14-day free trial
                        </span>
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                            <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                            No credit card required
                        </span>
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                            <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                            Setup in 5 mins
                        </span>
                    </div>

                    <div className="mt-7 pt-6 border-t border-gray-200/80 dark:border-zinc-800 grid grid-cols-3 gap-2 sm:gap-8 w-full max-w-lg">
                        <div className="flex flex-col items-center lg:items-start">
                            <div className="flex items-center gap-1 text-lg sm:text-2xl font-extrabold text-gray-900 dark:text-white">
                                <Users className="w-4 h-4 text-primary shrink-0" />
                                <span>1,200+</span>
                            </div>
                            <span className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400">Active Teams</span>
                        </div>
                        <div className="flex flex-col items-center lg:items-start">
                            <div className="flex items-center gap-1 text-lg sm:text-2xl font-extrabold text-gray-900 dark:text-white">
                                <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                                <span>99.9%</span>
                            </div>
                            <span className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400">Accuracy</span>
                        </div>
                        <div className="flex flex-col items-center lg:items-start">
                            <div className="flex items-center gap-1 text-lg sm:text-2xl font-extrabold text-gray-900 dark:text-white">
                                <Clock className="w-4 h-4 text-primary shrink-0" />
                                <span>5 Min</span>
                            </div>
                            <span className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400">Payroll Run</span>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-5 relative w-full flex flex-col items-center justify-center lg:justify-end animate-in fade-in zoom-in-95 duration-700 delay-700">
                    <PhoneAnimation />
                </div>
            </div>
        </section>
    );
};
