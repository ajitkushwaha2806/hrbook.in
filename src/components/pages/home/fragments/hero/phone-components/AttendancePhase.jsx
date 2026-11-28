import { cn } from "@/lib/utils";
import { Users, Clock } from "lucide-react";

const TEAM_MEMBERS = [
    { name: "Ananya Sharma", role: "Product Design", time: "09:01 AM", status: "Present" },
    { name: "Rohan Mehta", role: "Engineering", time: "09:04 AM", status: "Present" },
    { name: "Neha Kapoor", role: "Sales Lead", time: "09:18 AM", status: "Late" },
    { name: "Vikram Patel", role: "Operations", time: "Full Day", status: "On Leave" },
];

export const AttendancePhase = ({ isActive }) => {
    return (
        <div
            className={cn(
                "absolute inset-0 flex flex-col pt-11 pb-5 px-4 sm:px-5 transition-all duration-700",
                isActive ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-95 pointer-events-none"
            )}
        >
            <div className="flex items-center justify-between mb-3.5">
                <div className="min-w-0">
                    <h3 className="text-[15px] font-bold text-zinc-900 dark:text-zinc-100 whitespace-nowrap">
                        Today&apos;s Attendance
                    </h3>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Morning Shift • 9:00 AM</p>
                </div>
                <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4 text-primary" />
                </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mb-3.5">
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-md p-2.5 text-center">
                    <div className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">38</div>
                    <div className="text-[10px] font-medium text-zinc-600 dark:text-zinc-400">Present</div>
                </div>
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-md p-2.5 text-center">
                    <div className="text-base font-extrabold text-amber-600 dark:text-amber-400">3</div>
                    <div className="text-[10px] font-medium text-zinc-600 dark:text-zinc-400">Late</div>
                </div>
                <div className="bg-rose-500/10 border border-rose-500/20 rounded-md p-2.5 text-center">
                    <div className="text-base font-extrabold text-rose-600 dark:text-rose-400">2</div>
                    <div className="text-[10px] font-medium text-zinc-600 dark:text-zinc-400">Leave</div>
                </div>
            </div>

            <div className="space-y-2.5 flex-1 overflow-hidden">
                {TEAM_MEMBERS.map((member) => (
                    <div
                        key={member.name}
                        className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md px-3 py-2.5 flex items-center justify-between gap-2 shadow-xs"
                    >
                        <div className="min-w-0">
                            <div className="text-xs font-bold text-zinc-800 dark:text-zinc-100 truncate">
                                {member.name}
                            </div>
                            <div className="text-[10px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                                <Clock className="w-2.5 h-2.5" />
                                {member.time}
                            </div>
                        </div>
                        <span
                            className={cn(
                                "text-[10px] font-bold px-2 py-0.5 rounded-sm shrink-0",
                                member.status === "Present" && "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
                                member.status === "Late" && "bg-amber-500/15 text-amber-700 dark:text-amber-300",
                                member.status === "On Leave" && "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                            )}
                        >
                            {member.status}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

