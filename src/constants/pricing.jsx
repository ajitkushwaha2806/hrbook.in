export const PRICING_DATA = [
    {
        id: "starter",
        title: "Starter",
        description: "Ideal for small teams moving off manual registers.",
        price: 999,
        duration: "month",
        billingCycle: "Billed monthly • Up to 25 employees",
        isPopular: false,
        features: [
            "GPS & Selfie Attendance",
            "Shift & Roster Management",
            "Leave & Holiday Tracker",
            "Daily WhatsApp / Email Reports",
            "Employee Mobile App (iOS & Android)"
        ]
    },
    {
        id: "growth",
        title: "Growth",
        description: "Complete attendance & automated payroll for growing companies.",
        price: 2499,
        duration: "month",
        billingCycle: "Billed monthly • Up to 100 employees",
        isPopular: true,
        badge: "Most Popular",
        features: [
            "Everything in Starter",
            "1-Click Automated Payroll",
            "PF, ESI, PT & TDS Compliance",
            "Biometric Device Integration",
            "Multi-Branch Geo-Fencing"
        ]
    },
    {
        id: "enterprise",
        title: "Enterprise",
        description: "Tailored workflows & priority support for large workforces.",
        price: 5999,
        duration: "month",
        billingCycle: "Billed monthly • Unlimited employees",
        isPopular: false,
        badge: "Best Value",
        features: [
            "Everything in Growth",
            "Custom Approval Workflows",
            "Dedicated Account Manager",
            "REST API & Tally / ERP Sync",
            "24/7 Priority Phone Support"
        ]
    }
];

export const PRICING_FAQ = [
    {
        question: "Are there any hidden fees or setup costs?",
        answer: "No, we believe in complete transparency. The price you see is the price you pay — no setup fees, no hardware lock-in, and no per-punch charges."
    },
    {
        question: "Can I switch plans as my team grows?",
        answer: "Yes! You can upgrade or downgrade your plan anytime from your HRBook dashboard. Unused days are automatically prorated."
    },
    {
        question: "Does HRBook work with existing biometric machines?",
        answer: "Yes, our Growth and Enterprise plans sync seamlessly with popular biometric devices alongside mobile GPS and selfie check-ins."
    },
    {
        question: "Do you offer a free trial or refund?",
        answer: "Every plan includes a 14-day free trial with full features, plus a 7-day money-back guarantee on your first paid billing cycle."
    }
];
