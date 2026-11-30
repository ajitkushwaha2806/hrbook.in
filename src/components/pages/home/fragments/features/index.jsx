"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Clock,
    CalendarCheck,
    Wallet,
    Banknote,
    Building2,
    MapPin,
    Check,
    X,
    Sparkles,
    Users,
    FileText,
    ScanFace,
    Download,
    ShieldCheck,
} from "lucide-react";
import SectionWrapper from "@/components/global/section-wrapper";
import { AccentText } from "@/components/ui/accent-text";
import { cn } from "@/lib/utils";

const MODULES = [
    { id: "attendance", label: "Attendance Logs", icon: Clock, badge: "Live GPS" },
    { id: "leaves", label: "Leave Approvals", icon: CalendarCheck, badge: "1-Tap" },
    { id: "payroll", label: "Payroll", icon: Wallet, badge: "5-Min Run" },
    { id: "advances", label: "Salary Advances", icon: Banknote, badge: "Instant" },
    { id: "departments", label: "Departments", icon: Building2, badge: "Multi-Branch" },
    { id: "payslip", label: "Payslip", icon: FileText, badge: "PDF Ready" },
    { id: "geofence", label: "Geo-Fence", icon: MapPin, badge: "Radius Lock" },
    { id: "facescan", label: "Face Scan", icon: ScanFace, badge: "AI Selfie" },
];

const INITIAL_LOGS = [
    { id: 1, name: "Aarav Mehta", role: "Sales Lead", time: "09:02 AM", branch: "Mumbai HQ", status: "On Time" },
    { id: 2, name: "Priya Nair", role: "UI Designer", time: "09:14 AM", branch: "Bengaluru", status: "On Time" },
    { id: 3, name: "Rohan Verma", role: "Field Exec", time: "09:41 AM", branch: "Mumbai HQ", status: "Late" },
];

const INITIAL_LEAVES = [
    { id: 1, name: "Sneha Kulkarni", type: "Casual Leave", dates: "12–13 Dec (2d)", status: "Pending" },
    { id: 2, name: "Vikram Singh", type: "Sick Leave", dates: "15 Dec (1d)", status: "Pending" },
    { id: 3, name: "Ananya Das", type: "Comp-Off", dates: "18 Dec (1d)", status: "Approved" },
];

const INITIAL_ADVANCES = [
    { id: 1, name: "Deepak Kumar", amount: "₹8,000", reason: "Medical", status: "Pending" },
    { id: 2, name: "Meera Joshi", amount: "₹5,000", reason: "Travel", status: "Disbursed" },
];

export default function FeaturesSection() {
    const [activeTab, setActiveTab] = useState("attendance");
    const [branchFilter, setBranchFilter] = useState("All");
    const [logs, setLogs] = useState(INITIAL_LOGS);
    const [leaves, setLeaves] = useState(INITIAL_LEAVES);
    const [payrollRun, setPayrollRun] = useState(false);
    const [advances, setAdvances] = useState(INITIAL_ADVANCES);
    const [payslipDownloaded, setPayslipDownloaded] = useState(false);
    const [geoRadius, setGeoRadius] = useState("100m");
    const [geoCheckedIn, setGeoCheckedIn] = useState(false);
    const [faceVerified, setFaceVerified] = useState(false);

    const handleSimulatePunch = () => {
        const newLog = {
            id: Date.now(),
            name: "You (Demo)",
            role: "Team Member",
            time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
            branch: branchFilter === "All" ? "Mumbai HQ" : branchFilter,
            status: "On Time",
        };
        setLogs((prev) => [newLog, ...prev.slice(0, 3)]);
    };

    const handleLeaveAction = (id, status) => {
        setLeaves((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    };

    const handleAdvanceAction = (id) => {
        setAdvances((prev) => prev.map((a) => (a.id === id ? { ...a, status: "Disbursed" } : a)));
    };

    const filteredLogs = branchFilter === "All" ? logs : logs.filter((l) => l.branch === branchFilter);

    return (
        <SectionWrapper
            id="features"
            title={
                <div className="mx-auto mb-10 max-w-2xl text-center">
                    <span className="inline-flex items-center rounded-md bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary mb-4">
                        Interactive Preview
                    </span>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight mb-3">
                        Built for modern <AccentText>HR teams</AccentText>
                    </h2>
                    <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400">
                        Click any module to try HRBook.in live.
                    </p>
                </div>
            }
        >
            <div className="max-w-5xl mx-auto rounded-md border border-neutral-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xl overflow-hidden">
                {/* Mobile horizontal tabs */}
                <div className="flex md:hidden items-center gap-2 p-3 border-b border-neutral-200 dark:border-zinc-800 overflow-x-auto bg-neutral-50 dark:bg-zinc-950/50">
                    {MODULES.map((mod) => {
                        const Icon = mod.icon;
                        const active = activeTab === mod.id;
                        return (
                            <button
                                key={mod.id}
                                type="button"
                                onClick={() => setActiveTab(mod.id)}
                                className={cn(
                                    "shrink-0 inline-flex items-center gap-2 px-3 py-2 rounded-md text-xs font-semibold transition-all cursor-pointer",
                                    active
                                        ? "bg-primary/10 text-primary border border-primary/30"
                                        : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-zinc-800"
                                )}
                            >
                                <Icon className="w-4 h-4" />
                                <span>{mod.label}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 min-h-[380px]">
                    {/* Desktop Sidebar (inspired by HRBook.in Administration nav) */}
                    <aside className="hidden md:flex md:col-span-4 lg:col-span-3 flex-col border-r border-neutral-200 dark:border-zinc-800 bg-neutral-50/70 dark:bg-zinc-950/40 p-4">
                        <p className="px-3 mb-3 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                            Administration
                        </p>
                        <nav className="space-y-1">
                            {MODULES.map((mod) => {
                                const Icon = mod.icon;
                                const active = activeTab === mod.id;
                                return (
                                    <button
                                        key={mod.id}
                                        type="button"
                                        onClick={() => setActiveTab(mod.id)}
                                        className={cn(
                                            "w-full flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium transition-all cursor-pointer relative",
                                            active
                                                ? "bg-primary/10 text-neutral-900 dark:text-white font-semibold border border-primary/25"
                                                : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-zinc-800/70"
                                        )}
                                    >
                                        {active && (
                                            <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-primary" />
                                        )}
                                        <span className="flex items-center gap-2.5">
                                            <Icon className={cn("w-4 h-4", active ? "text-primary" : "text-neutral-400")} />
                                            <span>{mod.label}</span>
                                        </span>
                                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-sm bg-neutral-200/70 dark:bg-zinc-800 text-neutral-600 dark:text-neutral-300">
                                            {mod.badge}
                                        </span>
                                    </button>
                                );
                            })}
                        </nav>
                    </aside>

                    {/* Interactive Preview Canvas */}
                    <div className="md:col-span-8 lg:col-span-9 p-5 sm:p-7 flex flex-col justify-between">
                        <AnimatePresence mode="wait">
                            {activeTab === "attendance" && (
                                <motion.div
                                    key="attendance"
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.18 }}
                                    className="space-y-4"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                                                Live Attendance Logs
                                            </h3>
                                            <p className="text-xs text-neutral-500">
                                                GPS & selfie-verified punches across branches
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {["All", "Mumbai HQ", "Bengaluru"].map((b) => (
                                                <button
                                                    key={b}
                                                    type="button"
                                                    onClick={() => setBranchFilter(b)}
                                                    className={cn(
                                                        "px-2.5 py-1 rounded-sm text-xs font-semibold cursor-pointer transition-colors",
                                                        branchFilter === b
                                                            ? "bg-primary text-white"
                                                            : "bg-neutral-100 dark:bg-zinc-800 text-neutral-600 dark:text-neutral-300"
                                                    )}
                                                >
                                                    {b}
                                                </button>
                                            ))}
                                            <button
                                                type="button"
                                                onClick={handleSimulatePunch}
                                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-bold hover:bg-emerald-500/25 cursor-pointer"
                                            >
                                                <MapPin className="w-3.5 h-3.5" />
                                                Simulate Punch
                                            </button>
                                        </div>
                                    </div>

                                    <div className="divide-y divide-neutral-100 dark:divide-zinc-800 border border-neutral-200 dark:border-zinc-800 rounded-md">
                                        {filteredLogs.map((log) => (
                                            <div key={log.id} className="flex items-center justify-between px-4 py-3 text-sm">
                                                <div>
                                                    <p className="font-semibold text-neutral-900 dark:text-white">{log.name}</p>
                                                    <p className="text-xs text-neutral-500">{log.role} • {log.branch}</p>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span className="text-xs font-mono text-neutral-600 dark:text-neutral-300">{log.time}</span>
                                                    <span
                                                        className={cn(
                                                            "px-2 py-0.5 rounded-sm text-[11px] font-bold",
                                                            log.status === "On Time"
                                                                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                                                : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                                                        )}
                                                    >
                                                        {log.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === "leaves" && (
                                <motion.div
                                    key="leaves"
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.18 }}
                                    className="space-y-4"
                                >
                                    <div>
                                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                                            1-Tap Leave Approvals
                                        </h3>
                                        <p className="text-xs text-neutral-500">
                                            Approve or decline requests — synced straight to payroll
                                        </p>
                                    </div>
                                    <div className="divide-y divide-neutral-100 dark:divide-zinc-800 border border-neutral-200 dark:border-zinc-800 rounded-md">
                                        {leaves.map((item) => (
                                            <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
                                                <div>
                                                    <p className="font-semibold text-neutral-900 dark:text-white">{item.name}</p>
                                                    <p className="text-xs text-neutral-500">{item.type} • {item.dates}</p>
                                                </div>
                                                {item.status === "Pending" ? (
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleLeaveAction(item.id, "Approved")}
                                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-emerald-500 text-white text-xs font-bold hover:bg-emerald-600 cursor-pointer"
                                                        >
                                                            <Check className="w-3.5 h-3.5" /> Approve
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleLeaveAction(item.id, "Declined")}
                                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-neutral-200 dark:bg-zinc-800 text-neutral-700 dark:text-neutral-300 text-xs font-bold hover:bg-neutral-300 cursor-pointer"
                                                        >
                                                            <X className="w-3.5 h-3.5" /> Decline
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <span
                                                        className={cn(
                                                            "px-2.5 py-1 rounded-sm text-xs font-bold",
                                                            item.status === "Approved"
                                                                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                                                : "bg-red-500/15 text-red-600 dark:text-red-400"
                                                        )}
                                                    >
                                                        {item.status}
                                                    </span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === "payroll" && (
                                <motion.div
                                    key="payroll"
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.18 }}
                                    className="space-y-5"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                                                Automated Monthly Payroll
                                            </h3>
                                            <p className="text-xs text-neutral-500">
                                                PF, ESI, PT & TDS calculated automatically
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setPayrollRun((v) => !v)}
                                            className={cn(
                                                "inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-bold transition-all cursor-pointer",
                                                payrollRun
                                                    ? "bg-emerald-500 text-white"
                                                    : "bg-primary text-white hover:bg-[#d8573a]"
                                            )}
                                        >
                                            <Sparkles className="w-3.5 h-3.5" />
                                            {payrollRun ? "Payroll Processed ✓" : "Run Payroll Now"}
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        <div className="p-4 rounded-md border border-neutral-200 dark:border-zinc-800 bg-neutral-50/70 dark:bg-zinc-950/40">
                                            <p className="text-xs text-neutral-500 mb-1">Net Payable (42 Staff)</p>
                                            <p className="text-xl font-extrabold text-neutral-900 dark:text-white">₹14,82,400</p>
                                        </div>
                                        <div className="p-4 rounded-md border border-neutral-200 dark:border-zinc-800 bg-neutral-50/70 dark:bg-zinc-950/40">
                                            <p className="text-xs text-neutral-500 mb-1">PF + ESI + PT</p>
                                            <p className="text-xl font-extrabold text-neutral-900 dark:text-white">₹1,64,200</p>
                                        </div>
                                        <div className="p-4 rounded-md border border-neutral-200 dark:border-zinc-800 bg-neutral-50/70 dark:bg-zinc-950/40">
                                            <p className="text-xs text-neutral-500 mb-1">Status</p>
                                            <p className={cn("text-sm font-bold mt-1", payrollRun ? "text-emerald-600" : "text-primary")}>
                                                {payrollRun ? "Payslips Sent" : "Ready to Run"}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === "advances" && (
                                <motion.div
                                    key="advances"
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.18 }}
                                    className="space-y-4"
                                >
                                    <div>
                                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                                            Salary Advances
                                        </h3>
                                        <p className="text-xs text-neutral-500">
                                            Auto-deducted in the next payroll cycle
                                        </p>
                                    </div>
                                    <div className="divide-y divide-neutral-100 dark:divide-zinc-800 border border-neutral-200 dark:border-zinc-800 rounded-md">
                                        {advances.map((adv) => (
                                            <div key={adv.id} className="flex items-center justify-between px-4 py-3 text-sm">
                                                <div>
                                                    <p className="font-semibold text-neutral-900 dark:text-white">{adv.name}</p>
                                                    <p className="text-xs text-neutral-500">{adv.reason} • {adv.amount}</p>
                                                </div>
                                                {adv.status === "Pending" ? (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleAdvanceAction(adv.id)}
                                                        className="px-3 py-1 rounded-sm bg-primary text-white text-xs font-bold hover:bg-[#d8573a] cursor-pointer"
                                                    >
                                                        Disburse
                                                    </button>
                                                ) : (
                                                    <span className="px-2.5 py-1 rounded-sm bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                                                        Disbursed
                                                    </span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === "departments" && (
                                <motion.div
                                    key="departments"
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.18 }}
                                    className="space-y-4"
                                >
                                    <div>
                                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                                            Departments & Branches
                                        </h3>
                                        <p className="text-xs text-neutral-500">
                                            Real-time headcount across offices and field teams
                                        </p>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        {[
                                            { name: "Sales & Field", count: "18 / 20 Present", branch: "Mumbai HQ" },
                                            { name: "Engineering", count: "14 / 14 Present", branch: "Bengaluru" },
                                            { name: "Operations", count: "9 / 10 Present", branch: "Delhi NCR" },
                                        ].map((dept) => (
                                            <div key={dept.name} className="p-4 rounded-md border border-neutral-200 dark:border-zinc-800 bg-neutral-50/70 dark:bg-zinc-950/40 space-y-1.5">
                                                <div className="flex items-center gap-2 text-primary">
                                                    <Users className="w-4 h-4" />
                                                    <span className="text-xs font-bold uppercase tracking-wide">{dept.branch}</span>
                                                </div>
                                                <p className="font-bold text-neutral-900 dark:text-white">{dept.name}</p>
                                                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">{dept.count}</p>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === "payslip" && (
                                <motion.div
                                    key="payslip"
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.18 }}
                                    className="space-y-4"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                                                Instant Payslips
                                            </h3>
                                            <p className="text-xs text-neutral-500">
                                                Downloadable PDF salary slips in Web & Android app
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setPayslipDownloaded((v) => !v)}
                                            className={cn(
                                                "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-bold transition-all cursor-pointer",
                                                payslipDownloaded
                                                    ? "bg-emerald-500 text-white"
                                                    : "bg-primary text-white hover:bg-[#d8573a]"
                                            )}
                                        >
                                            <Download className="w-3.5 h-3.5" />
                                            {payslipDownloaded ? "Payslip Downloaded ✓" : "Download PDF"}
                                        </button>
                                    </div>
                                    <div className="rounded-md border border-neutral-200 dark:border-zinc-800 p-4 bg-neutral-50/70 dark:bg-zinc-950/40 space-y-3 text-sm">
                                        <div className="flex justify-between items-center pb-2 border-b border-neutral-200 dark:border-zinc-800">
                                            <span className="font-bold text-neutral-900 dark:text-white">Aarav Mehta • Nov 2026</span>
                                            <span className="text-xs font-semibold text-emerald-600">Net Pay: ₹42,500</span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-2 text-xs">
                                            <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                                                <span>Basic + HRA</span>
                                                <span className="font-semibold text-neutral-900 dark:text-white">₹38,000</span>
                                            </div>
                                            <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                                                <span>PF + PT</span>
                                                <span className="font-semibold text-red-500">-₹2,200</span>
                                            </div>
                                            <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                                                <span>Special Allowance</span>
                                                <span className="font-semibold text-neutral-900 dark:text-white">₹6,700</span>
                                            </div>
                                            <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                                                <span>Paid Days</span>
                                                <span className="font-semibold text-neutral-900 dark:text-white">30 / 30</span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === "geofence" && (
                                <motion.div
                                    key="geofence"
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.18 }}
                                    className="space-y-4"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                                                Geo-Fence Attendance
                                            </h3>
                                            <p className="text-xs text-neutral-500">
                                                Lock check-ins within your office or site radius
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            {["100m", "250m", "500m"].map((r) => (
                                                <button
                                                    key={r}
                                                    type="button"
                                                    onClick={() => setGeoRadius(r)}
                                                    className={cn(
                                                        "px-2.5 py-1 rounded-sm text-xs font-semibold cursor-pointer",
                                                        geoRadius === r
                                                            ? "bg-primary text-white"
                                                            : "bg-neutral-100 dark:bg-zinc-800 text-neutral-600 dark:text-neutral-300"
                                                    )}
                                                >
                                                    {r}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="rounded-md border border-neutral-200 dark:border-zinc-800 p-5 bg-neutral-50/70 dark:bg-zinc-950/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-11 h-11 rounded-md bg-primary/15 text-primary flex items-center justify-center">
                                                <MapPin className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm text-neutral-900 dark:text-white">
                                                    Mumbai HQ • {geoRadius} Radius Active
                                                </p>
                                                <p className="text-xs text-neutral-500">
                                                    {geoCheckedIn ? "Inside perimeter • Punch allowed ✓" : "GPS lock active for field & office staff"}
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setGeoCheckedIn((v) => !v)}
                                            className={cn(
                                                "px-4 py-2 rounded-md text-xs font-bold cursor-pointer transition-all",
                                                geoCheckedIn
                                                    ? "bg-emerald-500 text-white"
                                                    : "bg-primary text-white hover:bg-[#d8573a]"
                                            )}
                                        >
                                            {geoCheckedIn ? "Checked In ✓" : "Test Geo Check-In"}
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === "facescan" && (
                                <motion.div
                                    key="facescan"
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.18 }}
                                    className="space-y-4"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                            <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                                                Face Scan Attendance (HRBook App)
                                            </h3>
                                            <p className="text-xs text-neutral-500">
                                                Zero proxy punching with AI selfie liveness check
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setFaceVerified((v) => !v)}
                                            className={cn(
                                                "inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-bold cursor-pointer transition-all",
                                                faceVerified
                                                    ? "bg-emerald-500 text-white"
                                                    : "bg-primary text-white hover:bg-[#d8573a]"
                                            )}
                                        >
                                            <ScanFace className="w-4 h-4" />
                                            {faceVerified ? "Face Verified ✓" : "Scan & Punch In"}
                                        </button>
                                    </div>
                                    <div className="rounded-md border border-neutral-200 dark:border-zinc-800 p-5 bg-neutral-50/70 dark:bg-zinc-950/40 flex items-center gap-4">
                                        <div
                                            className={cn(
                                                "w-14 h-14 rounded-md flex items-center justify-center shrink-0 transition-colors",
                                                faceVerified
                                                    ? "bg-emerald-500/15 text-emerald-500"
                                                    : "bg-primary/10 text-primary"
                                            )}
                                        >
                                            {faceVerified ? <ShieldCheck className="w-7 h-7" /> : <ScanFace className="w-7 h-7" />}
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm text-neutral-900 dark:text-white">
                                                {faceVerified ? "99.4% Face Match • Attendance Marked" : "Ready for Selfie Verification"}
                                            </p>
                                            <p className="text-xs text-neutral-500">
                                                {faceVerified
                                                    ? "Synced to Attendance Logs & Payroll"
                                                    : "Works on HRBook Android & Web app with anti-spoofing"}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}
