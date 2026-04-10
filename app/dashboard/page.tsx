"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
    Home, Leaf, CloudRain, TrendingUp, Settings, Menu, X, 
    Send, Bot, User, AlertTriangle, Sprout, Wheat, Camera,
    ChevronRight, Bell, TrendingDown, Bug, MapPin, Navigation, Satellite, HelpCircle, Play
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";

interface ChatMessage {
    id: number;
    role: "user" | "assistant";
    content: string;
    timestamp: Date;
}

const sidebarItems = [
    { icon: Home, label: "Home", key: "home", href: "/" },
    { icon: Sprout, label: "Advisor", key: "advisor", href: "/advisor" },
    { icon: Camera, label: "Scanner", key: "scanner", href: "/scanner" },
    { icon: Wheat, label: "Mandi", key: "harvest", href: "/harvest" },
    { icon: TrendingUp, label: "Schemes", key: "schemes", href: "/schemes" },
    { icon: Satellite, label: "Satellite", key: "satellite", href: "/satellite" },
    { icon: Leaf, label: "Soil", key: "soil", href: "/soil" },
];

interface SmartAlert {
    id: number;
    type: "rain" | "pest" | "price";
    title: string;
    message: string;
    icon: any;
    color: string;
}

const getAlerts = (lang: string): SmartAlert[] => {
    const alertData: Record<string, { rain: string; pest: string; price: string }> = {
        en: { rain: "Heavy rainfall expected tomorrow", pest: "Pest outbreak in tomato crop", price: "Wheat price dropped 15%" },
        hi: { rain: "कल भारी बारिश की संभावना", pest: "टमाटर फसल में कीट का प्रकोप", price: "गेहूं के दाम में 15% की गिरावट" },
        or: { rain: "କଲ୍ ବହୁତ ବର୍ଷା ଆଶା", pest: "ଟମ\u093e\u091f\u0930 ଫ\u0938\u0932\u003a\u0940 \\u0940\u091f", price: "ଗ\u0947\u0939\u0942\u0902 ମ\u0942\u0932\u094d\u092f 15% କ\u092e" },
        ta: { rain: "நாளை கடுமையான மழை", pest: "தக்காளி பயிரில் பூச்சி தாக்குதல்", price: "கோதுமை விலை 15% குறைந்துள்ளது" },
        te: { rain: "Tomorrow heavy rain", pest: "Tomato lo pest attack", price: "Wheat price 15% down" },
        bn: { rain: "আগামীকাল ভারী বৃষ্টি", pest: "টমেটো ফসলে পোকা", price: "গমের দাম ১৫% কমেছে" },
        mr: { rain: "उद्या मोठा पाऊस", pest: "टोमॅटर पिकात कीट", price: "गहूंच्या किमतीत 15% घसरण" },
        kn: { rain: "ನಾಳೆ ಭಾರಿ ಮಳೆ", pest: "ಟೊಮ್ಯಾಟೊ ಬೆಳೆಯಲ್ಲಿ ಕೀಟ", price: "ಗೋಧಿ ಬೆಲೆ 15% ಕಡಿಮೆ" },
        gu: { rain: "આવતીકાલે ભારે વર્ષા", pest: "ટમાટરમાં પાકનો કીટ", price: "ઘઉંના ભાવ 15% ઘટ્યા" },
    };
    
    const alerts = alertData[lang] || alertData["en"];
    
    return [
        { id: 1, type: "rain" as const, title: "Rain Alert", message: alerts.rain, icon: CloudRain, color: "blue" },
        { id: 2, type: "pest" as const, title: "Pest Warning", message: alerts.pest, icon: Bug, color: "red" },
        { id: 3, type: "price" as const, title: "Price Drop", message: alerts.price, icon: TrendingDown, color: "green" },
    ];
};

export default function DashboardPage() {
    const router = useRouter();
    const { t, language } = useLanguage();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
        { id: 1, role: "assistant", content: "Namaste! I'm your farming assistant. Ask me about crops, weather, schemes, or any farming query.", timestamp: new Date("2026-01-01T10:00:00") }
    ]);
    const [chatInput, setChatInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [location, setLocation] = useState<{ city: string; state: string } | null>(null);
    const [loadingLocation, setLoadingLocation] = useState(true);
    const [locationError, setLocationError] = useState<string | null>(null);
    const [showHelp, setShowHelp] = useState(false);

    useEffect(() => {
        const getLocation = () => {
            if (navigator.geolocation) {
                setLoadingLocation(true);
                setLocationError(null);
                
                // Use watchPosition for real-time tracking
                const watchId = navigator.geolocation.watchPosition(
                    (position) => {
                        const { latitude, longitude, accuracy } = position.coords;
                        console.log("GPS coords:", latitude, longitude, "Accuracy:", accuracy);
                        
                        // Only update if accuracy is good (< 1000 meters)
                        if (accuracy < 1000) {
                            // Expanded coordinate-based region detection
                            const regions = [
                                { city: "Kolkata", state: "West Bengal", latMin: 21.5, latMax: 23.5, lonMin: 87.5, lonMax: 89.5 },
                                { city: "Bhubaneswar", state: "Odisha", latMin: 19.5, latMax: 22, lonMin: 84.5, lonMax: 87 },
                                { city: "Delhi", state: "Delhi", latMin: 28.4, latMax: 28.9, lonMin: 76.8, lonMax: 77.4 },
                                { city: "Mumbai", state: "Maharashtra", latMin: 18.8, latMax: 19.5, lonMin: 72.6, lonMax: 73.3 },
                                { city: "Pune", state: "Maharashtra", latMin: 18.3, latMax: 18.8, lonMin: 73.6, lonMax: 74.5 },
                                { city: "Bangalore", state: "Karnataka", latMin: 12.5, latMax: 13.5, lonMin: 77.3, lonMax: 78 },
                                { city: "Chennai", state: "Tamil Nadu", latMin: 12.7, latMax: 13.5, lonMin: 80.1, lonMax: 80.5 },
                                { city: "Hyderabad", state: "Telangana", latMin: 17.2, latMax: 17.6, lonMin: 78.3, lonMax: 78.6 },
                                { city: "Ahmedabad", state: "Gujarat", latMin: 22.9, latMax: 23.2, lonMin: 72.4, lonMax: 72.8 },
                                { city: "Ludhiana", state: "Punjab", latMin: 30.7, latMax: 31.2, lonMin: 75.5, lonMax: 76 },
                                { city: "Jaipur", state: "Rajasthan", latMin: 26.8, latMax: 27.3, lonMin: 75.5, lonMax: 76 },
                                { city: "Lucknow", state: "Uttar Pradesh", latMin: 26.7, latMax: 27.3, lonMin: 80.8, lonMax: 81.2 },
                            ];
                            
                            let detectedRegion = { city: "Unknown", state: "Unknown" };
                            for (const region of regions) {
                                if (latitude >= region.latMin && latitude <= region.latMax &&
                                    longitude >= region.lonMin && longitude <= region.lonMax) {
                                    detectedRegion = { city: region.city, state: region.state };
                                    break;
                                }
                            }
                            
                            setLocation(detectedRegion);
                            setLoadingLocation(false);
                        }
                    },
                    (error) => {
                        console.log("Location error:", error.message);
                        setLocationError(error.message);
                        setLoadingLocation(false);
                    },
                    { 
                        enableHighAccuracy: true,
                        timeout: 10000,
                        maximumAge: 0
                    }
                );
                
                return () => {
                    navigator.geolocation.clearWatch(watchId);
                };
            } else {
                setLocationError("Geolocation not supported");
                setLoadingLocation(false);
            }
        };
        
        getLocation();
    }, []);

    const refreshLocation = () => {
        if (navigator.geolocation) {
            setLoadingLocation(true);
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    console.log("Refreshed GPS coords:", latitude, longitude);
                    
                    const regions = [
                        { city: "Kolkata", state: "West Bengal", latMin: 21.5, latMax: 23.5, lonMin: 87.5, lonMax: 89.5 },
                        { city: "Bhubaneswar", state: "Odisha", latMin: 19.5, latMax: 22, lonMin: 84.5, lonMax: 87 },
                        { city: "Delhi", state: "Delhi", latMin: 28.4, latMax: 28.9, lonMin: 76.8, lonMax: 77.4 },
                        { city: "Mumbai", state: "Maharashtra", latMin: 18.8, latMax: 19.5, lonMin: 72.6, lonMax: 73.3 },
                        { city: "Pune", state: "Maharashtra", latMin: 18.3, latMax: 18.8, lonMin: 73.6, lonMax: 74.5 },
                        { city: "Bangalore", state: "Karnataka", latMin: 12.5, latMax: 13.5, lonMin: 77.3, lonMax: 78 },
                        { city: "Chennai", state: "Tamil Nadu", latMin: 12.7, latMax: 13.5, lonMin: 80.1, lonMax: 80.5 },
                        { city: "Hyderabad", state: "Telangana", latMin: 17.2, latMax: 17.6, lonMin: 78.3, lonMax: 78.6 },
                        { city: "Ahmedabad", state: "Gujarat", latMin: 22.9, latMax: 23.2, lonMin: 72.4, lonMax: 72.8 },
                        { city: "Ludhiana", state: "Punjab", latMin: 30.7, latMax: 31.2, lonMin: 75.5, lonMax: 76 },
                        { city: "Jaipur", state: "Rajasthan", latMin: 26.8, latMax: 27.3, lonMin: 75.5, lonMax: 76 },
                        { city: "Lucknow", state: "Uttar Pradesh", latMin: 26.7, latMax: 27.3, lonMin: 80.8, lonMax: 81.2 },
                    ];
                    
                    let detectedRegion = { city: "Unknown", state: "Unknown" };
                    for (const region of regions) {
                        if (latitude >= region.latMin && latitude <= region.latMax &&
                            longitude >= region.lonMin && longitude <= region.lonMax) {
                            detectedRegion = { city: region.city, state: region.state };
                            break;
                        }
                    }
                    
                    setLocation(detectedRegion);
                    setLoadingLocation(false);
                },
                () => {
                    setLoadingLocation(false);
                }
            );
        }
    };

    const handleNavClick = (item: typeof sidebarItems[0]) => {
        router.push(item.href);
    };

    const sendMessage = async () => {
        if (!chatInput.trim()) return;
        
        const userMsg: ChatMessage = {
            id: Date.now(),
            role: "user",
            content: chatInput,
            timestamp: new Date()
        };
        setChatMessages(prev => [...prev, userMsg]);
        const currentInput = chatInput;
        setChatInput("");
        setIsTyping(true);

        // Simple local responses instead of API
        setTimeout(() => {
            const localResponses: Record<string, Record<string, string>> = {
                en: {
                    default: "I'm here to help with your farming questions. You can ask me about crop diseases, weather forecasts, government schemes, or market prices.",
                    greeting: "Namaste! I'm your farming assistant. How can I help you today?",
                    disease: "For crop disease help, please use our Crop Advisor feature.",
                    weather: "For accurate weather forecasts, please check the dashboard weather card.",
                    schemes: "We have many government schemes for farmers. Visit the Schemes section.",
                    market: "Check the Mandi Prices section for real-time market rates."
                },
                hi: {
                    default: "मैं आपकी खेती से संबंधित प्रश्नों में मदद करने के लिए यहां हूं।",
                    greeting: "नमस्ते! मैं आपका कृषि सहायक हूं।",
                    disease: "फसल की बीमारी के लिए, कृपया फसल सलाहकार का उपयोग करें।",
                    weather: "मौसम पूर्वानुमान के लिए डैशबोर्ड देखें।",
                    schemes: "किसानों के लिए कई सरकारी योजनाएं हैं।",
                    market: "मंडी भाव अनुभाग देखें।"
                }
            };
            
            const responses = localResponses[language] || localResponses["en"];
            const lowerInput = currentInput.toLowerCase();
            
            let responseText = responses.default;
            if (lowerInput.includes("hello") || lowerInput.includes("hi") || lowerInput.includes("namaste")) {
                responseText = responses.greeting;
            } else if (lowerInput.includes("disease") || lowerInput.includes("bug") || lowerInput.includes("ro")) {
                responseText = responses.disease;
            } else if (lowerInput.includes("weather") || lowerInput.includes("rain")) {
                responseText = responses.weather;
            } else if (lowerInput.includes("scheme") || lowerInput.includes("government")) {
                responseText = responses.schemes;
            } else if (lowerInput.includes("market") || lowerInput.includes("mandi") || lowerInput.includes("price")) {
                responseText = responses.market;
            }

            const aiMsg: ChatMessage = {
                id: Date.now() + 1,
                role: "assistant",
                content: responseText,
                timestamp: new Date()
            };
            setChatMessages(prev => [...prev, aiMsg]);
            setIsTyping(false);
        }, 1000);
    };

    const [hour, setHour] = useState(12);

    useEffect(() => {
        setHour(new Date().getHours());
    }, []);
    const greeting = hour < 12 ? t("goodMorning") : hour < 17 ? t("goodAfternoon") : t("goodEvening");

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar - Desktop */}
            <aside className="hidden md:flex flex-col w-64 bg-white shadow-xl fixed inset-y-0 left-0 z-50">
                <div className="flex flex-col h-full">
                    <div className="p-5 border-b">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                                <Leaf className="text-white" size={22} />
                            </div>
                            <span className="text-xl font-extrabold text-gray-900">Krishimitra</span>
                        </div>
                    </div>
                    <nav className="flex-1 p-4 space-y-2">
                        {sidebarItems.map((item) => (
                            <button
                                key={item.key}
                                onClick={() => handleNavClick(item)}
                                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-gray-700 hover:bg-gray-100 hover:text-green-600"
                            >
                                <item.icon size={20} />
                                <span className="font-bold">{item.label}</span>
                            </button>
                        ))}
                        <button
                            onClick={() => setShowHelp(true)}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-indigo-600 hover:bg-indigo-50"
                        >
                            <HelpCircle size={20} />
                            <span className="font-bold">Help</span>
                        </button>
                    </nav>
                    <div className="p-4 border-t">
                        <button onClick={() => router.push('/')} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50">
                            <span className="font-bold">Logout</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Mobile Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 md:hidden ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex flex-col h-full">
                    <div className="p-5 border-b flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                                <Leaf className="text-white" size={22} />
                            </div>
                            <span className="text-xl font-bold text-gray-800">Krishimitra</span>
                        </div>
                        <button onClick={() => setSidebarOpen(false)} className="p-2">
                            <X size={22} />
                        </button>
                    </div>
                    <nav className="flex-1 p-4 space-y-2">
                        {sidebarItems.map((item) => (
                            <button
                                key={item.key}
                                onClick={() => { handleNavClick(item); setSidebarOpen(false); }}
                                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-gray-700 hover:bg-gray-100 hover:text-green-600"
                            >
                                <item.icon size={20} />
                                <span className="font-bold">{item.label}</span>
                            </button>
                        ))}
                        <button
                            onClick={() => { setShowHelp(true); setSidebarOpen(false); }}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-indigo-600 hover:bg-indigo-50"
                        >
                            <HelpCircle size={20} />
                            <span className="font-bold">Help</span>
                        </button>
                    </nav>
                    <div className="p-4 border-t">
                        <button onClick={() => router.push('/')} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50">
                            <span className="font-bold">Logout</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 md:ml-64">
                {/* Top Bar */}
                <header className="bg-white shadow-sm sticky top-0 z-40">
                    <div className="flex items-center justify-between px-4 py-3">
                        <div className="flex items-center gap-3">
                            <button onClick={() => setSidebarOpen(true)} className="md:hidden p-2">
                                <Menu size={24} />
                            </button>
                            <h1 className="text-xl font-extrabold text-gray-900">{t("dashboard")}</h1>
                        </div>
                        <div className="flex items-center gap-2">
                            <button 
                                onClick={() => setShowHelp(true)}
                                className="p-2 text-green-600 hover:bg-green-50 rounded-xl transition-colors"
                                title="Help"
                            >
                                <HelpCircle size={22} />
                            </button>
                            <LanguageSwitcher />
                        </div>
                    </div>
                </header>

                <main className="p-4 space-y-6">
                    {/* Hero Card with Location */}
                    <div className="relative overflow-hidden bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-5 shadow-lg">
                        <div className="relative">
                            <p className="text-green-100 text-sm font-bold">{greeting} 👋</p>
                            <h1 className="text-2xl font-extrabold text-white mt-1">{t("welcome")}</h1>
                            <p className="text-green-100 text-sm font-medium mt-1">{t("welcomeDesc")}</p>
                        </div>
                        {/* Location Badge */}
                        {loadingLocation ? (
                            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-full">
                                <Navigation size={14} className="animate-spin text-white" />
                                <span className="text-white text-xs font-medium">Detecting location...</span>
                            </div>
                        ) : location && (
                            <div className="mt-3 flex items-center gap-2">
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-full">
                                    <MapPin size={14} className="text-white" />
                                    <span className="text-white text-xs font-bold">{location.city}, {location.state}</span>
                                </div>
                                <button 
                                    onClick={refreshLocation}
                                    className="p-1.5 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                                    title="Refresh location"
                                >
                                    <Navigation size={14} className="text-white" />
                                </button>
                            </div>
                        )}
                        {locationError && (
                            <div className="mt-2 text-xs text-red-200 font-medium">
                                {locationError} - <button onClick={refreshLocation} className="underline">Retry</button>
                            </div>
                        )}
                    </div>

                    {/* Location-based Info Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-white rounded-2xl p-4 shadow-md border-l-4 border-blue-500">
                            <div className="flex items-center gap-2 mb-2">
                                <CloudRain size={18} className="text-blue-500" />
                                <span className="text-sm font-bold text-gray-700">Weather</span>
                            </div>
                            <p className="text-xs font-semibold text-gray-500">{loadingLocation ? "Detecting..." : location ? `Hyperlocal: ${location.city}` : "Not available"}</p>
                            <p className="text-lg font-extrabold text-gray-900 mt-1">28°C</p>
                        </div>
                        <div className="bg-white rounded-2xl p-4 shadow-md border-l-4 border-amber-500">
                            <div className="flex items-center gap-2 mb-2">
                                <Wheat size={18} className="text-amber-500" />
                                <span className="text-sm font-bold text-gray-700">Nearest Mandi</span>
                            </div>
                            <p className="text-xs font-semibold text-gray-500">{loadingLocation ? "Detecting..." : location ? `Nearest: ${location.city}` : "Not available"}</p>
                            <p className="text-lg font-extrabold text-gray-900 mt-1">12 mandis</p>
                        </div>
                        <div className="bg-white rounded-2xl p-4 shadow-md border-l-4 border-purple-500">
                            <div className="flex items-center gap-2 mb-2">
                                <TrendingUp size={18} className="text-purple-500" />
                                <span className="text-sm font-bold text-gray-700">Schemes</span>
                            </div>
                            <p className="text-xs font-semibold text-gray-500">{loadingLocation ? "Detecting..." : location ? `Region: ${location.state}` : "Not available"}</p>
                            <p className="text-lg font-extrabold text-gray-900 mt-1">8 schemes</p>
                        </div>
                    </div>

                    {/* Quick Actions - Mobile */}
                    <div className="grid grid-cols-4 gap-2 md:hidden">
                        {sidebarItems.slice(1).map((item) => (
                            <button
                                key={item.key}
                                onClick={() => handleNavClick(item)}
                                className="flex flex-col items-center gap-2 py-3 rounded-2xl bg-white shadow-md"
                            >
                                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                                    <item.icon size={18} className="text-green-600" />
                                </div>
                                <span className="text-[10px] font-bold text-gray-700">{item.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Overview Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {/* Weather Card */}
                        <div className="bg-white rounded-2xl p-5 shadow-md">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center">
                                        <CloudRain className="text-sky-600" size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-500">{t("currentWeather")}</p>
                                        <p className="text-2xl font-extrabold text-gray-900">28°C</p>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-3">
                                <div className="text-center p-2 bg-gray-50 rounded-xl">
                                    <p className="text-xs font-semibold text-gray-500">{t("temp")}</p>
                                    <p className="text-sm font-bold">32°C</p>
                                </div>
                                <div className="text-center p-2 bg-gray-50 rounded-xl">
                                    <p className="text-xs font-semibold text-gray-500">{t("humidity")}</p>
                                    <p className="text-sm font-bold">65%</p>
                                </div>
                                <div className="text-center p-2 bg-gray-50 rounded-xl">
                                    <p className="text-xs font-semibold text-gray-500">{t("wind")}</p>
                                    <p className="text-sm font-bold">12km/h</p>
                                </div>
                            </div>
                        </div>

                        {/* Crop Status Card */}
                        <div className="bg-white rounded-2xl p-5 shadow-md">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                                        <Leaf className="text-green-600" size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-500">{t("cropStatus")}</p>
                                        <p className="text-2xl font-extrabold text-gray-900">{t("healthy")}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-gray-700">Rice</span>
                                    <span className="text-sm font-bold text-green-600">{t("growing")}</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2">
                                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }} />
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-gray-700">Tomato</span>
                                    <span className="text-sm font-bold text-amber-600">{t("needsAttention")}</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2">
                                    <div className="bg-amber-500 h-2 rounded-full" style={{ width: '45%' }} />
                                </div>
                            </div>
                        </div>

                        {/* Alerts Card */}
                        <div className="bg-white rounded-2xl p-5 shadow-md">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                                        <AlertTriangle className="text-red-600" size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-500">{t("alerts")}</p>
                                        <p className="text-2xl font-extrabold text-gray-900">3 {t("active")}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                {getAlerts(language).slice(0, 3).map((alert) => (
                                    <div key={alert.id} className={`flex items-start gap-2 p-2 rounded-xl ${
                                        alert.color === 'blue' ? 'bg-blue-50' : alert.color === 'red' ? 'bg-red-50' : 'bg-green-50'
                                    }`}>
                                        <alert.icon size={16} className={`mt-0.5 flex-shrink-0 ${
                                            alert.color === 'blue' ? 'text-blue-500' : alert.color === 'red' ? 'text-red-500' : 'text-green-500'
                                        }`} />
                                        <div>
                                            <p className={`text-xs font-bold ${
                                                alert.color === 'blue' ? 'text-blue-700' : alert.color === 'red' ? 'text-red-700' : 'text-green-700'
                                            }`}>{alert.title}</p>
                                            <p className={`text-xs font-semibold line-clamp-1 ${
                                                alert.color === 'blue' ? 'text-blue-600' : alert.color === 'red' ? 'text-red-600' : 'text-green-600'
                                            }`}>{alert.message}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Feature Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <button onClick={() => router.push('/advisor')} className="bg-white rounded-2xl p-5 shadow-md flex items-center gap-4 hover:shadow-lg transition-shadow">
                            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center">
                                <Sprout className="text-green-600" size={28} />
                            </div>
                            <div className="text-left">
                                <h3 className="font-extrabold text-gray-900">{t("cropAdvisor")}</h3>
                                <p className="text-sm font-semibold text-gray-500">{t("cropAdvisorDesc")}</p>
                            </div>
                            <ChevronRight className="text-gray-400 ml-auto" size={20} />
                        </button>

                        <button onClick={() => router.push('/harvest')} className="bg-white rounded-2xl p-5 shadow-md flex items-center gap-4 hover:shadow-lg transition-shadow">
                            <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center">
                                <Wheat className="text-amber-600" size={28} />
                            </div>
                            <div className="text-left">
                                <h3 className="font-extrabold text-gray-900">{t("mandiPrices")}</h3>
                                <p className="text-sm font-semibold text-gray-500">{t("mandiPricesDesc")}</p>
                            </div>
                            <ChevronRight className="text-gray-400 ml-auto" size={20} />
                        </button>

                        <button onClick={() => router.push('/scanner')} className="bg-white rounded-2xl p-5 shadow-md flex items-center gap-4 hover:shadow-lg transition-shadow">
                            <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center">
                                <Camera className="text-red-600" size={28} />
                            </div>
                            <div className="text-left">
                                <h3 className="font-extrabold text-gray-900">{t("plantScanner")}</h3>
                                <p className="text-sm font-semibold text-gray-500">{t("plantScannerDesc")}</p>
                            </div>
                            <ChevronRight className="text-gray-400 ml-auto" size={20} />
                        </button>

                        <button onClick={() => router.push('/schemes')} className="bg-white rounded-2xl p-5 shadow-md flex items-center gap-4 hover:shadow-lg transition-shadow">
                            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center">
                                <TrendingUp className="text-purple-600" size={28} />
                            </div>
                            <div className="text-left">
                                <h3 className="font-extrabold text-gray-900">{t("govtSchemes")}</h3>
                                <p className="text-sm font-semibold text-gray-500">{t("govtSchemesDesc")}</p>
                            </div>
                            <ChevronRight className="text-gray-400 ml-auto" size={20} />
                        </button>
                    </div>

                    {/* AI Chat Assistant */}
                    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                        <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                                    <Bot className="text-white" size={22} />
                                </div>
                                <div>
                                    <h2 className="font-extrabold text-white">{t("aiAssistant")}</h2>
                                    <p className="text-green-100 text-xs font-medium">{t("aiAssistantDesc")}</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="h-64 sm:h-80 overflow-y-auto p-4 space-y-4 bg-gray-50">
                            {chatMessages.map((msg) => (
                                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-green-600 text-white' : 'bg-white shadow-md border border-gray-200'}`}>
                                        <p className="text-base font-bold text-gray-900">{msg.content}</p>
                                        <p className={`text-xs mt-2 font-semibold ${msg.role === 'user' ? 'text-green-100' : 'text-gray-500'}`}>
                                            {msg.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white shadow-md p-4 rounded-2xl border border-gray-200">
                                        <div className="flex gap-1">
                                            <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                            <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                            <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="p-4 bg-white border-t">
                            <div className="flex gap-3">
                                <input
                                    type="text"
                                    value={chatInput}
                                    onChange={(e) => setChatInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                                    placeholder={language === "en" ? "Ask about crops, weather, schemes..." : "फसल, मौसम, योजनाओं के बारे में पूछें..."}
                                    className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-green-500 font-bold text-gray-900 placeholder:text-gray-400"
                                />
                                <button 
                                    onClick={sendMessage}
                                    className="px-5 py-3 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transition-colors flex items-center gap-2"
                                >
                                    <Send size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            {/* Sidebar Overlay */}
            {sidebarOpen && (
                <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-40 md:hidden" />
            )}

            {showHelp && (
                <div className="fixed inset-0 bg-black/70 z-[9999] flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl p-6 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                                    <HelpCircle size={28} className="text-green-600" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-extrabold text-gray-900">How to Use KrishiMitra</h2>
                                    <p className="text-base text-gray-500">Your Complete Farming Guide</p>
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
                                        <p className="text-sm text-gray-400">Click play to watch how to use KrishiMitra</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
                                <h3 className="text-lg font-bold text-blue-800 mb-3">App Features Overview</h3>
                                <div className="space-y-3 text-base text-blue-700">
                                    <div className="flex items-start gap-3">
                                        <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</span>
                                        <p><span className="font-bold">Crop Doctor (Advisor):</span> Get AI-powered advice for your crops based on soil, weather, and location</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</span>
                                        <p><span className="font-bold">Disease Scanner:</span> Take a photo of your plant to identify diseases and get treatment</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</span>
                                        <p><span className="font-bold">Mandi Prices:</span> Check real-time market prices for your crops</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</span>
                                        <p><span className="font-bold">Government Schemes:</span> Find and apply for farmer welfare schemes</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">5</span>
                                        <p><span className="font-bold">Satellite Health:</span> View crop health across India using satellite imagery</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">6</span>
                                        <p><span className="font-bold">AI Assistant:</span> Chat with our farming expert for any questions</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-green-50 rounded-2xl p-5 border border-green-100">
                                <h3 className="text-lg font-bold text-green-800 mb-3">Quick Start Guide</h3>
                                <div className="space-y-2 text-base text-green-700">
                                    <p>1. Use the sidebar or bottom menu to navigate between features</p>
                                    <p>2. Enable location for personalized recommendations</p>
                                    <p>3. Change language using the language switcher</p>
                                    <p>4. Use the AI chat for any farming questions</p>
                                    <p>5. Check weather and alerts for your area</p>
                                </div>
                            </div>

                            <div className="bg-purple-50 rounded-2xl p-5 border border-purple-100">
                                <h3 className="text-lg font-bold text-purple-800 mb-3">Tips for Best Experience</h3>
                                <div className="space-y-2 text-base text-purple-700">
                                    <p>• Keep your location enabled for accurate weather & recommendations</p>
                                    <p>• Upload clear photos for disease detection</p>
                                    <p>• Check Mandi prices before selling your produce</p>
                                    <p>• Stay updated on government schemes for benefits</p>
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