"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, Rocket } from "lucide-react";
import Button from "@/components/global/button";
import { navLinks, navMobileLinks } from "./helper/constants";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => isOpen && setIsOpen(false);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isOpen]);

    return (
        <header className="absolute top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl px-4 rounded-md backdrop-blur-md bg-white/85 dark:bg-zinc-950/75 border border-gray-200/80 dark:border-zinc-800 shadow-sm transition-all duration-300">
            <div className="flex items-center justify-between py-2.5">
                <Link href="/" className="group flex items-center">
                    <Image
                        src="/assets/logo/hrbook-logo-wide.png"
                        alt="HRBook.in — Attendance. Payroll. HR."
                        width={512}
                        height={200}
                        className="h-10 sm:h-11 w-auto rounded-md shadow-sm group-hover:opacity-95 transition-opacity"
                        priority
                    />
                </Link>

                <nav className="hidden md:flex items-center space-x-8">
                    {navLinks?.map((link, i) => (
                        <div
                            key={i}
                            className="animate-in fade-in slide-in-from-top-2 duration-500 fill-mode-both"
                            style={{ animationDelay: `${i * 100}ms` }}
                        >
                            <Link
                                href={link.href}
                                className="relative text-sm font-medium text-gray-700 dark:text-gray-200 transition-colors group"
                            >
                                {link.title}
                                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        </div>
                    ))}
                </nav>

                <div className="flex items-center gap-3 md:gap-4">
                    <div className="hidden md:flex items-center gap-4">
                        <AnimatedThemeToggler className="p-2 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all focus:outline-none" />
                        <GetStartedButton />
                    </div>

                    <div className="flex items-center gap-3 md:hidden">
                        <AnimatedThemeToggler className="p-2 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all focus:outline-none" />
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-800 dark:text-white p-1 focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div
                    className="md:hidden pb-4 pt-2 space-y-2 border-t border-gray-200 dark:border-gray-800 animate-in fade-in slide-in-from-top-2 duration-300"
                >
                    {navMobileLinks?.map((link, i) => (
                        <Link
                            key={i}
                            href={link.href}
                            className="block text-gray-800 dark:text-gray-100 py-2 px-1 border-b border-gray-100 dark:border-gray-800 text-sm font-medium hover:text-primary transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.title}
                        </Link>
                    ))}
                    <div className="pt-2">
                        <GetStartedButton className="w-full justify-center" />
                    </div>
                </div>
            )}
        </header>
    );
}


export const GetStartedButton = ({ className = "" }) => {
    return (
        <Button text="Start Free Trial" variant="primary" href="#pricing" size="sm" icon={{ icon: Rocket, position: "start" }} className={className} />
    )
}