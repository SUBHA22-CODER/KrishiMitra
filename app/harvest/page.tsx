"use client";

import { useState } from "react";
import { ArrowLeft, TrendingUp, TrendingDown, Search, MapPin, Wheat, HelpCircle, X, Clock, History, Calendar, Play } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

const marketData = [
    { id: 1, crop: "Wheat (Lokwan)", price: "₹2,450", unit: "per quintal", trend: "up", percentage: "+2.4%", location: "Indore Mandi" },
    { id: 2, crop: "Rice (Basmati)", price: "₹4,100", unit: "per quintal", trend: "up", percentage: "+1.2%", location: "Karnal Mandi" },
    { id: 3, crop: "Soybean", price: "₹4,800", unit: "per quintal", trend: "down", percentage: "-0.8%", location: "Ujjain Mandi" },
    { id: 4, crop: "Onion", price: "₹1,200", unit: "per quintal", trend: "down", percentage: "-5.4%", location: "Lasalgaon Mandi" },
    { id: 5, crop: "Tomato", price: "₹800", unit: "per quintal", trend: "up", percentage: "+12.5%", location: "Kolar Mandi" },
    { id: 6, crop: "Cotton", price: "₹7,200", unit: "per quintal", trend: "up", percentage: "+0.5%", location: "Rajkot Mandi" },
    { id: 7, crop: "Maize", price: "₹2,100", unit: "per quintal", trend: "up", percentage: "+1.8%", location: "Gulbarga Mandi" },
    { id: 8, crop: "Potato", price: "₹950", unit: "per quintal", trend: "down", percentage: "-2.1%", location: "Agra Mandi" },
];

interface SavedSearch {
    id: string;
    crop: string;
    location: string;
    timestamp: number;
}

export default function MarketPricePage() {
    const router = useRouter();
    const { t, language } = useLanguage();
    const [searchQuery, setSearchQuery] = useState("");
    const [filterLocation, setFilterLocation] = useState("All");
    const [showHelp, setShowHelp] = useState(false);
    const [recentSearches, setRecentSearches] = useState<SavedSearch[]>([]);
    const [showHistory, setShowHistory] = useState(false);

    const isRegional = language !== "en";

    const titles = {
        en: { main: "Mandi Prices", subtitle: "Real-time market rates", search: "Search crops...", filter: "Filter", allLocations: "All Locations", prices: "Prices are indicative and may vary from actual Mandi rates.", recentSearches: "Recent Searches", clearHistory: "Clear", noRecent: "No recent searches" },
        hi: { main: "मंडी भाव", subtitle: "रियल-टाइम बाजार दर", search: "फसलें खोजें...", filter: "फ़िल्टर", allLocations: "सभी स्थान", prices: "भाव संकेतिक हैं।", recentSearches: "हाल की खोजें", clearHistory: "हटाएं", noRecent: "कोई हाल की खोज नहीं" },
        or: { main: "ମଣ୍ଡୀ ମୂଲ୍ୟ", subtitle: "ରିଆଲ-ଟାਈਮ ବଜਾਰ ଦਰ", search: "ଫସଲ ଖୋଜୁନ୍\u0924\u0941...", filter: "ଫିଲଟର", allLocations: "ସମସ୍ତ ସ୍\u0925\u093e\u0928", prices: "ମୂଲ୍\u092f ସ\u0942\u091a\u0915 ଅ\u091f\u0947।", recentSearches: "ସ\u093e\u092e\u094d\u092a\u094d\u0930\u0924ୀ\u0915 ଖ\u094b\u091c", clearHistory: "ମ\u093f\u0924\u093f", noRecent: "କ\u094b\u0908 ସ\u093e\u092e\u094d\u092a\u094d\u0930\u0924\u0940\u0915 ନ\u093e\u090f" },
        te: { main: "Mandi ధరలు", subtitle: "Real-time market rates", search: " crops...", filter: "Filter", allLocations: "All Locations", prices: "Indicative prices.", recentSearches: "Recent", clearHistory: "Clear", noRecent: "No recent" },
        ta: { main: "மண்டி விலைகள்", subtitle: "Real-time market rates", search: " crops...", filter: "Filter", allLocations: "All Locations", prices: "Indicative prices.", recentSearches: "Recent", clearHistory: "Clear", noRecent: "No recent" },
        bn: { main: "মন্ডি দাম", subtitle: "Real-time market rates", search: " crops...", filter: "Filter", allLocations: "All Locations", prices: "Indicative prices.", recentSearches: "সাম্প্রতিক", clearHistory: "মুছুন", noRecent: "কোন সাম্প্রতিক নেই" },
        mr: { main: "मंडी भाव", subtitle: "Real-time market rates", search: " crops...", filter: "Filter", allLocations: "All Locations", prices: "Indicative prices.", recentSearches: "अलीकडील", clearHistory: "हटवा", noRecent: "काही नाही" },
        kn: { main: "ಮಂಡಿ ಬೆಲೆಗಳು", subtitle: "Real-time market rates", search: " crops...", filter: "Filter", allLocations: "All Locations", prices: "Indicative prices.", recentSearches: "ಇತ್ತೀಚಿನ", clearHistory: "ತೆರಿಗೆ", noRecent: "ಯಾವುದೂ ಇಲ್ಲ" },
        gu: { main: "મંડી ભાવ", subtitle: "Real-time market rates", search: " crops...", filter: "Filter", allLocations: "All Locations", prices: "Indicative prices.", recentSearches: "તાજા", clearHistory: "સાફ", noRecent: "કંઈ નથી" }
    };

    const getTitle = (key: keyof typeof titles.en) => titles[language]?.[key] || titles.en[key];

    const filteredData = marketData.filter(item => {
        const matchesSearch = item.crop.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesLocation = filterLocation === "All" || item.location.includes(filterLocation);
        return matchesSearch && matchesLocation;
    });

    const saveSearch = (crop: string, location: string) => {
        if (!crop.trim() && location === "All") return;
        const newSearch: SavedSearch = {
            id: Date.now().toString(),
            crop: crop,
            location: location,
            timestamp: Date.now()
        };
        const updated = [newSearch, ...recentSearches.filter(s => 
            !(s.crop.toLowerCase() === crop.toLowerCase() && s.location === location)
        )].slice(0, 10);
        setRecentSearches(updated);
        localStorage.setItem("mandiSearchHistory", JSON.stringify(updated));
    };

    const clearHistory = () => {
        setRecentSearches([]);
        localStorage.removeItem("mandiSearchHistory");
    };

    const handleSearch = (crop: string, location: string) => {
        setSearchQuery(crop);
        setFilterLocation(location);
        setShowHistory(false);
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-28">
            <header className="bg-white border-b sticky top-0 z-30">
                <div className="flex items-center gap-3 p-4">
                    <button onClick={() => router.back()} className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors">
                        <ArrowLeft size={20} className="text-gray-700" />
                    </button>
                    <div className="flex-1">
                        <h1 className="text-xl font-extrabold text-gray-900">{getTitle("main")}</h1>
                        <p className="text-xs font-semibold text-gray-500">{getTitle("subtitle")}</p>
                    </div>
                    <button 
                        onClick={() => setShowHelp(true)}
                        className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600 hover:bg-green-200 transition-colors"
                    >
                        <HelpCircle size={20} />
                    </button>
                </div>
            </header>

            <main className="p-4 max-w-4xl mx-auto space-y-6">
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                                type="text"
                                placeholder={getTitle("search")}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 font-semibold"
                            />
                        </div>
                        <div className="relative min-w-[160px]">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <select 
                                value={filterLocation}
                                onChange={(e) => setFilterLocation(e.target.value)}
                                className="w-full pl-10 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 font-semibold appearance-none"
                            >
                                <option value="All">{getTitle("allLocations")}</option>
                                <option value="Indore">Indore</option>
                                <option value="Karnal">Karnal</option>
                                <option value="Lasalgaon">Lasalgaon</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="bg-amber-50 p-4 border-b border-amber-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Wheat className="text-amber-600" size={20} />
                            <h2 className="font-bold text-amber-900">{isRegional ? "आज के भाव" : "Today's Prices"}</h2>
                        </div>
                        <span className="text-xs font-bold px-2.5 py-1 bg-amber-100 text-amber-700 rounded-full">{isRegional ? "लाइव" : "Live"}</span>
                    </div>
                    
                    <div className="hidden md:block overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-100 text-left">
                                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Crop</th>
                                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Location</th>
                                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Price (₹)</th>
                                    <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Trend</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredData.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="font-bold text-gray-900">{item.crop}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">
                                            {item.location}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="font-bold text-gray-900">{item.price}</div>
                                            <div className="text-xs text-gray-400 font-medium">{item.unit}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className={`flex items-center gap-1 font-bold ${item.trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
                                                {item.trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                                                {item.percentage}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="md:hidden p-4 space-y-3">
                        {filteredData.map((item) => (
                            <div key={item.id} className="bg-gray-50 rounded-xl p-4">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="font-bold text-gray-900">{item.crop}</span>
                                    <span className={`text-sm font-bold ${item.trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
                                        {item.percentage}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">{item.location}</span>
                                    <span className="font-bold text-gray-900">{item.price}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <p className="text-center text-xs font-medium text-gray-400 mt-4">
                    {getTitle("prices")}
                </p>
            </main>

            {showHelp && (
                <div className="fixed inset-0 bg-black/70 z-[9999] flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl p-6 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                                    <HelpCircle size={28} className="text-green-600" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-extrabold text-gray-900">{isRegional ? "कैसे उपयोग करें" : "How to Use"}</h2>
                                    <p className="text-base text-gray-500">{isRegional ? "मंडी भाव गाइड" : "Mandi Prices Guide"}</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setShowHelp(false)}
                                className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors border-2 border-gray-300"
                            >
                                <X size={24} className="text-gray-700 font-bold" />
                            </button>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-5 border border-green-100">
                                <h3 className="text-lg font-bold text-green-800 mb-3 flex items-center gap-2">
                                    <Play size={20} className="text-green-600" />
                                    Demo Video
                                </h3>
                                <div className="bg-gray-100 rounded-xl h-64 flex items-center justify-center border-2 border-dashed border-gray-300">
                                    <div className="text-center">
                                        <Play size={48} className="text-gray-400 mx-auto mb-2" />
                                        <p className="text-base text-gray-500 font-medium">Demo video will be uploaded here</p>
                                    </div>
                                </div>
                            </div>

                            <button 
                                onClick={() => setShowHelp(false)}
                                className="w-full py-4 bg-green-600 text-white text-lg font-bold rounded-xl hover:bg-green-700 transition-colors"
                            >
                                Got It!
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}