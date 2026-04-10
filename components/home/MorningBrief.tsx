"use client";

import { useEffect, useState } from "react";
import { Sprout, CloudRain, Wheat, Leaf, TrendingUp, Bell } from "lucide-react";
import { fetchMorningBrief, type MorningBriefData } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";
import { useRouter } from "next/navigation";

function Skeleton({ className = "" }: { className?: string }) {
    return <div className={`animate-pulse rounded-2xl bg-gray-100 ${className}`} />;
}

export default function MorningBrief() {
    const [data, setData] = useState<MorningBriefData | null>(null);
    const [loaded, setLoaded] = useState(false);
    const { t } = useLanguage();
    const router = useRouter();

    useEffect(() => {
        fetchMorningBrief().then((res) => {
            setData(res);
            requestAnimationFrame(() => setLoaded(true));
        });
    }, []);

    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

    if (!data) {
        return (
            <section className="p-4 space-y-4">
                <Skeleton className="h-44 w-full rounded-2xl" />
                <Skeleton className="h-40 w-full rounded-2xl" />
                <div className="grid grid-cols-2 gap-3">
                    <Skeleton className="h-28 w-full rounded-2xl" />
                    <Skeleton className="h-28 w-full rounded-2xl" />
                </div>
            </section>
        );
    }

    const fadeClass = loaded ? "opacity-100" : "opacity-0";

    return (
        <section className="p-4 space-y-4">
            {/* Hero Card */}
            <div className={`relative overflow-hidden bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-5 shadow-lg ${fadeClass}`}>
                <div className="relative">
                    <div className="flex items-center justify-between mb-3">
                        <p className="text-green-100 text-sm font-medium">{greeting} 👋</p>
                        <button className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
                            <Bell className="text-white" size={18} />
                        </button>
                    </div>
                    <h1 className="text-2xl font-bold text-white">{t("welcome")}</h1>
                    <p className="text-green-100 text-sm mt-1">{t("welcomeDesc")}</p>
                    
                    <div className="flex gap-3 mt-4">
                        <button onClick={() => router.push('/schemes')} className="flex-1 py-2.5 bg-white text-green-700 rounded-xl font-semibold text-sm shadow-md">
                            {t("schemes")}
                        </button>
                        <button onClick={() => router.push('/harvest')} className="flex-1 py-2.5 bg-white/20 text-white rounded-xl font-semibold text-sm">
                            {t("mandi")}
                        </button>
                    </div>
                </div>
            </div>

            {/* Weather Card */}
            <div className={`bg-white rounded-2xl p-4 shadow-md ${fadeClass}`}>
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
                            <CloudRain className="text-sky-600" size={20} />
                        </div>
                        <div>
                            <h2 className="font-bold text-gray-800">{t("todaysWeather")}</h2>
                            <p className="text-xs text-gray-500">{t("today")}</p>
                        </div>
                    </div>
                    <span className="text-2xl font-bold text-gray-800">28°C</span>
                </div>
                
                <div className="grid grid-cols-3 gap-2 mb-3">
                    {[
                        { icon: "🌡️", label: t("temp"), value: data.weather.temp },
                        { icon: "💧", label: t("humidity"), value: data.weather.humidity },
                        { icon: "💨", label: t("wind"), value: data.weather.wind },
                    ].map((item) => (
                        <div key={item.label} className="bg-gray-50 rounded-xl p-2 text-center">
                            <span className="text-lg block mb-1">{item.icon}</span>
                            <span className="text-[10px] text-gray-500 block">{item.label}</span>
                            <span className="text-sm font-bold text-gray-800">{item.value}</span>
                        </div>
                    ))}
                </div>
                
                <div className="flex items-center gap-2 bg-amber-50 rounded-xl p-2.5">
                    <span className="text-lg">☀️</span>
                    <span className="text-sm font-medium text-gray-700">{data.weather.condition}</span>
                </div>
            </div>

            {/* Quick Actions */}
            <div className={`grid grid-cols-4 gap-2 ${fadeClass}`}>
                <button onClick={() => router.push('/advisor')} className="flex flex-col items-center gap-2 py-3 rounded-2xl bg-white shadow-md">
                    <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                        <Sprout size={18} className="text-green-600" />
                    </div>
                    <span className="text-[10px] font-medium text-gray-600">Advisor</span>
                </button>
                <button onClick={() => router.push('/scanner')} className="flex flex-col items-center gap-2 py-3 rounded-2xl bg-white shadow-md">
                    <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                        <Leaf size={18} className="text-red-600" />
                    </div>
                    <span className="text-[10px] font-medium text-gray-600">Scan</span>
                </button>
                <button onClick={() => router.push('/harvest')} className="flex flex-col items-center gap-2 py-3 rounded-2xl bg-white shadow-md">
                    <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                        <Wheat size={18} className="text-amber-600" />
                    </div>
                    <span className="text-[10px] font-medium text-gray-600">Mandi</span>
                </button>
                <button onClick={() => router.push('/schemes')} className="flex flex-col items-center gap-2 py-3 rounded-2xl bg-white shadow-md">
                    <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                        <TrendingUp size={18} className="text-purple-600" />
                    </div>
                    <span className="text-[10px] font-medium text-gray-600">Schemes</span>
                </button>
            </div>

            {/* Stats Cards */}
            <div className={`grid grid-cols-2 gap-3 ${fadeClass}`}>
                <div className="bg-white rounded-2xl p-4 shadow-md">
                    <div className="flex items-center justify-between mb-2">
                        <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                            <Sprout size={18} className="text-green-600" />
                        </div>
                        <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                            {data.tasks.filter((t) => t.status === "pending").length} {t("pending")}
                        </span>
                    </div>
                    <h3 className="font-bold text-gray-800">{t("todaysTasks")}</h3>
                    <div className="mt-2 space-y-1">
                        {data.tasks.slice(0, 2).map((task) => (
                            <div key={task.id} className="flex items-center gap-2">
                                <span className={`h-2 w-2 rounded-full ${task.status === "done" ? "bg-green-500" : "bg-amber-400"}`} />
                                <span className={`text-xs ${task.status === "done" ? "text-gray-400 line-through" : "text-gray-600"}`}>
                                    {task.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-4 shadow-md">
                    <div className="flex items-center justify-between mb-2">
                        <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                            <TrendingUp size={18} className="text-amber-600" />
                        </div>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{t("market")}</span>
                    </div>
                    <h3 className="font-bold text-gray-800">{t("marketPrice")}</h3>
                    <div className="mt-2 space-y-1">
                        {data.market.slice(0, 2).map((item) => (
                            <div key={item.crop} className="flex items-center justify-between p-1.5 rounded-lg bg-gray-50">
                                <span className="text-xs text-gray-600">{item.crop}</span>
                                <span className={`text-xs font-bold ${item.trend === "up" ? "text-green-600" : "text-red-500"}`}>
                                    {item.price}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
