import React from "react";

export function AccentText({ children }: { children: React.ReactNode }) {
    return (
        <span className="relative inline-block px-2 py-0.5 mx-0.5 rounded-sm bg-primary/10 text-primary border-b-2 border-primary/50">
            {children}
        </span>
    );
}

