"use client";

import { Globe, Check, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useState, useRef, useEffect } from "react";

const LANGUAGES = [
    { code: "en", native: "English", flag: "🇺🇸" },
    { code: "hi", native: "हिंदी", flag: "🇮🇳" },
    { code: "or", native: "ଓଡିଆ", flag: "🇮🇳" },
    { code: "te", native: "తెలుగు", flag: "🇮🇳" },
    { code: "ta", native: "தமிழ்", flag: "🇮🇳" },
    { code: "bn", native: "বাংলা", flag: "🇮🇳" },
    { code: "mr", native: "मराठी", flag: "🇮🇳" },
    { code: "kn", native: "ಕನ್ನಡ", flag: "🇮🇳" },
    { code: "gu", native: "ગુજરાતી", flag: "🇮🇳" },
];

export default function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const currentLang = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-2 bg-green-50 hover:bg-green-100 border-2 border-green-200 rounded-xl transition-colors"
            >
                <Globe size={18} className="text-green-600" />
                <span className="text-sm font-bold text-green-700">{currentLang.native}</span>
                <ChevronDown size={16} className={`text-green-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border-2 border-gray-100 z-50 overflow-hidden">
                    <div className="px-4 py-3 bg-green-500">
                        <p className="text-white text-sm font-bold">Select Language / भाषा चुनें</p>
                    </div>
                    <div className="py-2 max-h-80 overflow-y-auto">
                        {LANGUAGES.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => {
                                    setLanguage(lang.code as any);
                                    setIsOpen(false);
                                }}
                                className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-gray-50 ${
                                    language === lang.code ? "bg-green-50 text-green-700" : "text-gray-700"
                                }`}
                            >
                                <span className="text-lg">{lang.flag}</span>
                                <span className={`font-semibold ${language === lang.code ? 'text-green-700' : ''}`}>{lang.native}</span>
                                {language === lang.code && (
                                    <Check size={18} className="text-green-600 ml-auto" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}