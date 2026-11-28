import { MapPin, Smartphone, Zap, IndianRupee, ShieldCheck, HelpCircle } from "lucide-react";

export const FAQS = [
    {
        question: "What is HRBook.in?",
        answer: (
            <>
                HRBook.in is an all-in-one <span className="text-primary font-semibold">HR management and attendance platform</span> built for modern teams. It combines GPS &amp; selfie check-ins, shift scheduling, leave approvals, and automated payroll in one simple dashboard.
            </>
        ),
        icon: Smartphone
    },
    {
        question: "How does GPS & selfie attendance prevent proxy punching?",
        answer: (
            <>
                Employees clock in from their phone only when inside your <span className="text-primary font-semibold">configured geo-fence radius</span>, paired with a live selfie timestamp — eliminating buddy punching for both office and field teams.
            </>
        ),
        icon: MapPin
    },
    {
        question: "How fast can we set up our company on HRBook?",
        answer: (
            <>
                You can go live in <span className="text-primary font-semibold">under 5 minutes</span>. Upload your employee list via Excel, set your shift timings and leave policies, and invite your team with a single link.
            </>
        ),
        icon: Zap
    },
    {
        question: "Does HRBook handle Indian payroll and PF/ESI compliance?",
        answer: (
            <>
                <span className="text-primary font-semibold">Yes!</span> Attendance, late marks, overtime, and approved leaves flow directly into payroll, with built-in support for PF, ESI, Professional Tax, TDS, and downloadable PDF payslips.
            </>
        ),
        icon: IndianRupee
    },
    {
        question: "Is our employee and payroll data secure?",
        answer: (
            <>
                <span className="text-primary font-semibold">Absolutely.</span> All employee records, selfies, and salary data are encrypted in transit and at rest with strict role-based access controls.
            </>
        ),
        icon: ShieldCheck
    },
    {
        question: "What support is included if we need help migrating?",
        answer: (
            <>
                Every plan includes <span className="text-primary font-semibold">dedicated onboarding assistance</span> plus responsive email, chat, and phone support to help you import employee data and configure policies.
            </>
        ),
        icon: HelpCircle
    }
];
