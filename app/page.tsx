"use client";

import { useState } from "react";
import { Leaf, Eye, EyeOff, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function LoginPage() {
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { t, language } = useLanguage();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!phone || !password) return;
        
        setIsLoading(true);
        setTimeout(() => {
            router.push("/dashboard");
        }, 1000);
    };

    return (
        <main className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-100 flex flex-col">
            <div className="flex-1 flex items-center justify-center p-4">
                <div className="w-full max-w-md">
                    <div className="text-center mb-8">
                        <div className="w-20 h-20 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                            <Leaf className="text-white" size={40} />
                        </div>
                        <h1 className="text-3xl font-extrabold text-gray-900">Krishimitra</h1>
                        <p className="text-gray-700 mt-1 font-semibold">{t("welcomeDesc")}</p>
                    </div>

                    <form onSubmit={handleLogin} className="bg-white rounded-3xl p-6 shadow-xl">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-900 mb-1.5">
                                    {language === "en" ? "Phone Number" : "फोन नंबर"}
                                </label>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder={language === "en" ? "Enter your phone number" : "अपना फोन नंबर दर्ज करें"}
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 text-gray-900 font-semibold placeholder:text-gray-400"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-900 mb-1.5">
                                    {language === "en" ? "Password" : "पासवर्ड"}
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder={language === "en" ? "Enter your password" : "अपना पासवर्ड दर्ज करें"}
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 text-gray-900 font-semibold placeholder:text-gray-400"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <button type="button" className="text-sm font-semibold text-green-600 hover:underline">
                                    {language === "en" ? "Forgot Password?" : "पासवर्ड भूल गए?"}
                                </button>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading || !phone || !password}
                                className="w-full py-3.5 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" />
                                        {language === "en" ? "Logging in..." : "लॉग इन हो रहा है..."}
                                    </>
                                ) : (
                                    language === "en" ? "Login" : "लॉग इन करें"
                                )}
                            </button>
                        </div>

                        <div className="mt-6 text-center">
                            <p className="text-gray-700 text-sm font-semibold">
                                {language === "en" ? "Don't have an account?" : "खाता नहीं है?"}
                                <button type="button" className="text-green-600 font-bold ml-1 hover:underline">
                                    {language === "en" ? "Register" : "रजिस्टर करें"}
                                </button>
                            </p>
                        </div>
                    </form>

                    <p className="text-center text-gray-600 text-xs font-semibold mt-6">
                        {language === "en" 
                            ? "By logging in, you agree to our Terms & Privacy Policy" 
                            : "लॉग इन करके, आप हमारी शर्तों और गोपनीयता नीति से सहमत होते हैं"}
                    </p>
                </div>
            </div>
        </main>
    );
}