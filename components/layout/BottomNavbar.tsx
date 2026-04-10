"use client";

import { useRouter, usePathname } from "next/navigation";
import { Home, Stethoscope, Scan, Landmark, Wheat } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";

const navItems = [
    { id: "home", labelKey: "home", icon: Home, href: "/" },
    { id: "doctor", labelKey: "advisor", icon: Stethoscope, href: "/advisor" },
    { id: "scan", labelKey: "scanner", icon: Scan, href: "/scanner" },
    { id: "schemes", labelKey: "schemes", icon: Landmark, href: "/schemes" },
    { id: "harvest", labelKey: "harvest", icon: Wheat, href: "/harvest" },
];

export default function BottomNavbar() {
    const router = useRouter();
    const pathname = usePathname();
    const { t } = useLanguage();

    const activeTab = navItems.find((item) => item.href !== "/" && pathname.startsWith(item.href))?.id ?? "home";

    return (
        <>
            <div className="fixed top-0 right-0 z-50 p-2">
                <LanguageSwitcher />
            </div>
            <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-100 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
                <div className="flex max-w-md mx-auto">
                    {navItems.map((item) => {
                        const isActive = activeTab === item.id;
                        const Icon = item.icon;
                        return (
                            <button
                                key={item.id}
                                onClick={() => router.push(item.href)}
                                className={`flex-1 flex flex-col items-center gap-1 py-3 ${isActive ? "text-green-600" : "text-gray-400"}`}
                            >
                                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                                <span className="text-[10px] font-bold">{t(item.labelKey)}</span>
                            </button>
                        );
                    })}
                </div>
            </nav>
        </>
    );
}
