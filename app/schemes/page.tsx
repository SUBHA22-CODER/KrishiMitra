"use client";

import { useState } from "react";
import { ArrowLeft, ExternalLink, MapPin, Building2, Crown, ChevronDown, X, Check, HelpCircle, Play } from "lucide-react";
import { useRouter } from "next/navigation";
import { allSchemesData } from "@/lib/schemesData";
import { useLanguage } from "@/context/LanguageContext";

const STATES = [
    { id: "all", name: "All India", native: "All India" },
    { id: "odisha", name: "Odisha", native: "ଓଡିଶା" },
    { id: "maharashtra", name: "Maharashtra", native: "महाराष्ट्र" },
    { id: "uttar pradesh", name: "Uttar Pradesh", native: "उत्तर प्रदेश" },
    { id: "punjab", name: "Punjab", native: "ਪੰਜਾਬ" },
    { id: "gujarat", name: "Gujarat", native: "ગુજરાત" },
    { id: "west bengal", name: "West Bengal", native: "পশ্চিম বঙ্গ" },
    { id: "tamil nadu", name: "Tamil Nadu", native: "தமிழ்நாடு" },
    { id: "karnataka", name: "Karnataka", native: "ಕರ್ನಾಟಕ" },
    { id: "andhra pradesh", name: "Andhra Pradesh", native: "ఆంధ্র প্রदेश" },
    { id: "madhya pradesh", name: "Madhya Pradesh", native: "मध्य प्रदेश" },
    { id: "rajasthan", name: "Rajasthan", native: "राजस्थान" },
    { id: "haryana", name: "Haryana", native: "हरियाणा" },
];

const CATEGORIES = [
    { id: "all", label: "All" },
    { id: "financial", label: "Financial" },
    { id: "insurance", label: "Insurance" },
];

export default function SchemesPage() {
    const router = useRouter();
    const [selectedState, setSelectedState] = useState("all");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [showStateMenu, setShowStateMenu] = useState(false);
    const [showHelp, setShowHelp] = useState(false);
    const { language } = useLanguage();

    const isRegional = language !== "en";

    const titles = {
        en: { main: "Government Schemes", subtitle: "Schemes for Farmers", aiHelpTitle: "Need help finding a scheme?", aiHelpDesc: "Our AI assistant can analyze your profile to suggest the best government subsidies.", aiButton: "Ask AI Assistant" },
        hi: { main: "सरकारी योजनाएं", subtitle: "किसानों के लिए योजनाएं", aiHelpTitle: "योजना खोजने में मदद चाहिए?", aiHelpDesc: "हमारा AI आपके प्रोफाइल का विश्लेषण करके सर्वोत्तम सब्सिडी सुझा सकता है।", aiButton: "AI सहायक से पूछें" },
        or: { main: "ସରਕਾਰੀ ଯୋଜନା", subtitle: "କ\u093f\u0938\u093e\u0928\u093e\u0930\u093e\u0903 ପ\u0939\u0932", aiHelpTitle: "ଯୋଜନା ଖୋଜିବାରେ ସ\u093e\u092f\u0926?", aiHelpDesc: "AI ସ\u0939\u093e\u092fକ ସ\u0930\u094d\u0935\u094b\u0924\u094d\u0924\u092e ସ\u0939\u093e\u092f କ\u0930\u094b\u0902", aiButton: "AI ସ\u0939\u093e\u092f" },
        te: { main: "Government Schemes", subtitle: "Farmer schemes", aiHelpTitle: "Need help?", aiHelpDesc: "AI can help you.", aiButton: "Ask AI" },
        ta: { main: "Government Schemes", subtitle: "Farmer schemes", aiHelpTitle: "Need help?", aiHelpDesc: "AI can help you.", aiButton: "Ask AI" },
        bn: { main: "সরকারি প্রকল্প", subtitle: "কৃষক পকল্প", aiHelpTitle: "সাহায্য চান?", aiHelpDesc: "AI আপাকে সাহায্য করতে পারে।", aiButton: "AI জিজ্ঞাসা করুন" },
        mr: { main: "सरकारी योजना", subtitle: "शेतकऱ्यांसाठी योजना", aiHelpTitle: "मदत हवी?", aiHelpDesc: "AI तुम्हाला मदत करू शकतो.", aiButton: "AI विचारा" },
        kn: { main: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು", subtitle: "ರೈತರ ಯೋಜನೆಗಳು", aiHelpTitle: "ಸಹಾಯ ಬೇಕೇ?", aiHelpDesc: "AI ನಿಮಗೆ ಸಹಾಯ ಮಾಡಬಹುದು.", aiButton: "AI ಕೇಳಿ" },
        gu: { main: "સરકારી યોજનાઓ", subtitle: "ખેડૂત યોજનાઓ", aiHelpTitle: "મદદ જોઈએ?", aiHelpDesc: "AI તમને મદદ કરી શકે છે.", aiButton: "AI પૂછો" }
    };

    const getTitle = (key: keyof typeof titles.en) => titles[language]?.[key] || titles.en[key];

    const filteredSchemes = allSchemesData.filter(scheme => {
        const isFinancialOrInsurance = scheme.category === "financial" || scheme.category === "insurance";
        const isCentralScheme = scheme.states?.includes("all");
        const isStateScheme = scheme.states?.includes(selectedState);
        const stateMatch = selectedState === "all" || isCentralScheme || isStateScheme;
        const categoryMatch = selectedCategory === "all" || scheme.category === selectedCategory;
        return isFinancialOrInsurance && stateMatch && categoryMatch;
    });

    const currentState = STATES.find(s => s.id === selectedState);

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-5 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <button onClick={() => router.push('/dashboard')} className="p-2 bg-white/20 rounded-xl text-white hover:bg-white/30 transition-colors">
                            <ArrowLeft size={20} />
                        </button>
                        <Crown className="text-amber-300" size={20} />
                        <span className="text-amber-200 text-sm font-medium">{getTitle("main")}</span>
                    </div>
                    <button onClick={() => setShowHelp(true)} className="p-2 bg-white/20 rounded-xl text-white hover:bg-white/30 transition-colors">
                        <HelpCircle size={20} />
                    </button>
                </div>
                <h1 className="text-2xl font-bold text-white">{getTitle("subtitle")}</h1>
                <p className="text-green-100 text-sm mt-1">Financial & Insurance schemes by state</p>

                <button
                    onClick={() => setShowStateMenu(true)}
                    className="flex items-center justify-between w-full mt-4 px-4 py-3 bg-white/20 hover:bg-white/30 rounded-xl transition-colors"
                >
                    <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-white" />
                        <span className="text-white font-medium text-sm">
                            {isRegional ? (currentState?.native || currentState?.name) : currentState?.name}
                        </span>
                    </div>
                    <ChevronDown size={18} className="text-white" />
                </button>
            </div>

            <div className="flex gap-2 px-4 py-3 overflow-x-auto">
                {CATEGORIES.map(cat => (
                    <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-4 py-2 rounded-full font-medium text-sm whitespace-nowrap transition-colors ${
                            selectedCategory === cat.id 
                            ? "bg-green-500 text-white" 
                            : "bg-white text-gray-600 border border-gray-200"
                        }`}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

            <div className="px-4 py-4 space-y-4">
                {filteredSchemes.map(scheme => (
                    <div key={scheme.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                                    <Building2 className="text-green-600" size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">{scheme.name}</h3>
                                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                                        scheme.category === 'financial' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                                    }`}>
                                        {scheme.category}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{scheme.description}</p>
                        <button className="flex items-center gap-2 text-green-600 font-medium text-sm hover:text-green-700">
                            Learn More <ExternalLink size={14} />
                        </button>
                    </div>
                ))}

                {filteredSchemes.length === 0 && (
                    <div className="text-center py-10">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Crown className="text-gray-400" size={24} />
                        </div>
                        <h3 className="font-bold text-gray-700">No Schemes Found</h3>
                        <p className="text-gray-500 text-sm">Try selecting a different state or category</p>
                    </div>
                )}
            </div>

            {showStateMenu && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
                    <div className="bg-white rounded-t-3xl w-full max-h-[80vh] overflow-y-auto">
                        <div className="p-4 border-b flex items-center justify-between">
                            <h3 className="font-bold text-lg">Select State</h3>
                            <button onClick={() => setShowStateMenu(false)} className="p-2 bg-gray-100 rounded-full">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-4 space-y-2">
                            {STATES.map(state => (
                                <button
                                    key={state.id}
                                    onClick={() => { setSelectedState(state.id); setShowStateMenu(false); }}
                                    className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-gray-50"
                                >
                                    <span className="font-medium">{state.name}</span>
                                    {selectedState === state.id && <Check className="text-green-500" size={20} />}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {showHelp && (
                <div className="fixed inset-0 bg-black/70 z-[9999] flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl p-6 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                                    <HelpCircle size={28} className="text-purple-600" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-extrabold text-gray-900">{isRegional ? "कैसे उपयोग करें" : "How to Use"}</h2>
                                    <p className="text-base text-gray-500">{isRegional ? "सरकारी योजनाएं गाइड" : "Government Schemes Guide"}</p>
                                </div>
                            </div>
                            <button onClick={() => setShowHelp(false)} className="p-3 bg-gray-100 rounded-full hover:bg-gray-200">
                                <X size={24} className="text-gray-700" />
                            </button>
                        </div>

                        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-5 border border-purple-100">
                            <h3 className="text-lg font-bold text-purple-800 mb-3 flex items-center gap-2">
                                <Play size={20} className="text-purple-600" />
                                Demo Video
                            </h3>
                            <div className="bg-gray-100 rounded-xl h-64 flex items-center justify-center border-2 border-dashed border-gray-300">
                                <div className="text-center">
                                    <Play size={48} className="text-gray-400 mx-auto mb-2" />
                                    <p className="text-base text-gray-500">Demo video will be uploaded here</p>
                                </div>
                            </div>
                        </div>

                        <button onClick={() => setShowHelp(false)} className="w-full py-4 bg-purple-600 text-white text-lg font-bold rounded-xl mt-6">
                            Got It!
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}