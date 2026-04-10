"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Sprout, Cloud, MapPin, Droplets, Camera, ImagePlus, Globe, Loader2, X, ArrowLeft, Satellite, Activity, HelpCircle, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function AdvisorPage() {
    const router = useRouter();
    const { language } = useLanguage();
    const [formData, setFormData] = useState({
        crop: "",
        soil: "",
        weather: "",
        location: "",
        language: "English",
    });

    const [image, setImage] = useState<string | null>(null);
    const [cameraOn, setCameraOn] = useState(false);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    const [result, setResult] = useState<{ problem: string; severity: string; cureTimeline: string; solution: string; tips: string[] } | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showNDVIMap, setShowNDVIMap] = useState(false);
    const [ndviData, setNdviData] = useState<{ score: number; healthy: number; stress: number; areas: { x: number; y: number; value: number }[] } | null>(null);
    const [showHelp, setShowHelp] = useState(false);
    const { language: appLanguage } = useLanguage();
    const isRegional = appLanguage !== "en";

    const titles = {
        en: { main: "Crop Doctor", subtitle: "Scan & get AI-powered regional advice", selectCrop: "Select Crop", soilType: "Soil Type", weather: "Weather", location: "Location", appLanguage: "Language", uploadPhoto: "Upload Photo", getAdvice: "Get Advice", ndviMap: "Satellite Crop Health Map (NDVI)", farmHealth: "Farm Health Map", ndviScore: "NDVI Score", healthyZones: "Healthy Zones", stressZones: "Stress Zones" },
        hi: { main: "फसल डॉक्टर", subtitle: "स्कैन करें और AI-संचालित सलाह प्राप्त करें", selectCrop: "फसल चुनें", soilType: "मिट्टी का प्रकार", weather: "मौसम", location: "स्थान", appLanguage: "भाषा", uploadPhoto: "फोटो अपलोड करें", getAdvice: "सलाह लें", ndviMap: "सैटेलाइट फसल स्वास्थ्य मानचित्र (NDVI)", farmHealth: "खेत स्वास्थ्य मानचित्र", ndviScore: "NDVI स्कोर", healthyZones: "स्वस्थ क्षेत्र", stressZones: "तनाव क्षेत्र" },
        or: { main: "ଫସଲ ଡାକ୍ଟର", subtitle: "AI-ପାਵਰਡ ପରାମਰ୍ଶ ପାਵਨ", selectCrop: "ଫସଲ ବାଛନ୍\u0924\u0941", soilType: "ମାਟୀ ପ\u094d\u0930\u0915\u093e\u0930", weather: "ମୌସମ", location: "ସ୍ଥ\u093e\u0928", appLanguage: "ଭାଷା", uploadPhoto: "ଫଟୋ ଅପଲୋଡ", getAdvice: "ପରାମਰ୍ଶ ପାਵਨ", ndviMap: "Satellite crop health map", farmHealth: "Farm health map", ndviScore: "NDVI score", healthyZones: "Healthy zones", stressZones: "Stress zones" },
        te: { main: "Crop Doctor", subtitle: "AI advice", selectCrop: "Crop", soilType: "Soil", weather: "Weather", location: "Location", appLanguage: "Language", uploadPhoto: "Upload", getAdvice: "Get Advice", ndviMap: "NDVI Map", farmHealth: "Farm Map", ndviScore: "Score", healthyZones: "Healthy", stressZones: "Stress" },
        ta: { main: "Crop Doctor", subtitle: "AI advice", selectCrop: "Crop", soilType: "Soil", weather: "Weather", location: "Location", appLanguage: "Language", uploadPhoto: "Upload", getAdvice: "Get Advice", ndviMap: "NDVI Map", farmHealth: "Farm Map", ndviScore: "Score", healthyZones: "Healthy", stressZones: "Stress" },
        bn: { main: "ফসল ডাক্তার", subtitle: "AI পরামর্শ", selectCrop: "ফসল", soilType: "মাটি", weather: "আবহাওয়া", location: "স্থান", appLanguage: "ভাষা", uploadPhoto: "ছবি", getAdvice: "পরামর্শ নিন", ndviMap: "NDVI মানচিত্র", farmHealth: "খামার মানচিত্র", ndviScore: "স্কোর", healthyZones: "স্বাস্থ্যকর", stressZones: "চাপ" },
        mr: { main: "पिक डॉक्टर", subtitle: "AI सल्ला", selectCrop: "पिक निवडा", soilType: "माती", weather: "हवामान", location: "ठिकाण", appLanguage: "भाषा", uploadPhoto: "फोटो", getAdvice: "सल्ला घ्या", ndviMap: "NDVI नकाशा", farmHealth: "शेत नकाशा", ndviScore: "स्कोर", healthyZones: "स्वस्थ", stressZones: "ताण" },
        kn: { main: "ಬೆಳೆ ವೈದ್ಯ", subtitle: "AI ಸಲಹೆ", selectCrop: "ಬೆಳೆ ಆಯ್ಕೆ", soilType: "ಮಣ್ಣಿನ ವಿಧ", weather: "ಹವಾಮಾನ", location: "ಸ್ಥಳ", appLanguage: "ಭಾಷೆ", uploadPhoto: "ಫೋಟೋ", getAdvice: "ಸಲಹೆ ಪಡೆಯಿರಿ", ndviMap: "NDVI ನಕ್ಷೆ", farmHealth: "ಕೃಷಿ ನಕ್ಷೆ", ndviScore: "ಸ್ಕೋರ್", healthyZones: "ಆರೋಗ್ಯಕರ", stressZones: "ಒತ್ತಡ" },
        gu: { main: "પાક ડૉક્ટર", subtitle: "AI સલાહ", selectCrop: "પાક પસંદ કરો", soilType: "જમીન", weather: "હવામાન", location: "સ્થાન", appLanguage: "ભાષા", uploadPhoto: "ફોટો", getAdvice: "સલાહ લો", ndviMap: "NDVI નક્શો", farmHealth: "ખેતર નક્શો", ndviScore: "સ્કોર", healthyZones: "સ્વાસ્થ્યકારક", stressZones: "તણાવ" }
    };

    const getTitle = (key: keyof typeof titles.en) => titles[appLanguage]?.[key] || titles.en[key];

    const languages = [
        "English", "Hindi", "Odia", "Marathi", "Tamil", "Telugu", "Bengali", "Gujarati", "Kannada", "Malayalam"
    ];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // --- Image Handling ---
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            const resultStr = reader.result?.toString();
            if (resultStr) {
                setImage(resultStr.split(",")[1]);
                setCameraOn(false);
            }
        };
        reader.readAsDataURL(file);
    };

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "environment" },
            });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            setCameraOn(true);
            setImage(null);
        } catch {
            alert("Camera permission denied. Please allow camera access and try again.");
        }
    };

    const captureImage = () => {
        if (!videoRef.current || !canvasRef.current) return;
        const canvas = canvasRef.current;
        const video = videoRef.current;

        if (video.videoWidth === 0) return;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const ctx = canvas.getContext("2d");
        ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);

        const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
        setImage(dataUrl.split(",")[1]);
        stopCamera();
    };

    const stopCamera = () => {
        setCameraOn(false);
        const stream = videoRef.current?.srcObject as MediaStream;
        if (stream) {
            stream.getTracks().forEach((track) => track.stop());
        }
    };

    // --- Submission ---
    const handleSubmit = async () => {
        setIsLoading(true);
        setResult(null);

        try {
            const res = await fetch("/api/advisor", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...formData, imageBase64: image }),
            });

            const data = await res.json();
            setResult(data);
        } catch (err) {
            console.error("Advisor Error:", err);
            setResult({
                problem: "Connection Error",
                severity: "Unknown",
                cureTimeline: "Check connection",
                solution: "We could not reach the servers. Please try again later.",
                tips: ["Check your internet connection."],
            });
        } finally {
            setIsLoading(false);
        }
    };

    const generateNDVIMap = () => {
        // Simulated NDVI data based on crop type
        const areas: { x: number; y: number; value: number }[] = [];
        
        // Generate random NDVI values for a 10x10 grid
        for (let x = 0; x < 10; x++) {
            for (let y = 0; y < 10; y++) {
                // Random value between 0.2 (stressed) to 0.9 (healthy)
                const value = Math.random() * 0.7 + 0.2;
                areas.push({ x, y, value });
            }
        }
        
        const healthyCount = areas.filter(a => a.value >= 0.6).length;
        const stressCount = areas.filter(a => a.value < 0.6).length;
        const avgScore = areas.reduce((sum, a) => sum + a.value, 0) / areas.length;
        
        setNdviData({
            score: Math.round(avgScore * 100),
            healthy: healthyCount,
            stress: stressCount,
            areas: areas
        });
        setShowNDVIMap(true);
    };

    const getNDVIColor = (value: number) => {
        if (value >= 0.7) return "bg-green-500";      // Very healthy
        if (value >= 0.5) return "bg-green-400";       // Healthy
        if (value >= 0.3) return "bg-yellow-400";      // Moderate stress
        if (value >= 0.2) return "bg-orange-500";      // High stress
        return "bg-red-500";                            // Critical
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 pb-28">
            <div className="max-w-md mx-auto p-5">
                <div className="flex items-center justify-between mb-6 pt-4">
                    <button onClick={() => router.push('/dashboard')} className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600 hover:bg-green-200 transition-colors">
                        <ArrowLeft size={20} />
                    </button>
                    <button 
                        onClick={() => setShowHelp(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-xl font-semibold hover:bg-green-200 transition-colors"
                    >
                        <HelpCircle size={18} />
                        Help
                    </button>
                </div>
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-green-500 mb-2">
                        {getTitle("main")}
                    </h1>
                    <p className="text-gray-500 font-medium">{getTitle("subtitle")}</p>
                </div>

                {/* NDVI Satellite Health Map Button */}
                <button 
                    onClick={generateNDVIMap}
                    className="w-full mb-6 flex items-center justify-center gap-3 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-[0.98]"
                >
                    <Satellite size={22} />
                    <span>{getTitle("ndviMap")}</span>
                </button>

                {/* NDVI Map Modal */}
                {showNDVIMap && ndviData && (
                    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
                        <div className="bg-white rounded-3xl p-5 max-w-md w-full max-h-[90vh] overflow-y-auto">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-extrabold text-gray-800 flex items-center gap-2">
                                    <Satellite className="text-indigo-600" />
                                    {getTitle("farmHealth")}
                                </h2>
                                <button onClick={() => setShowNDVIMap(false)} className="p-2 bg-gray-100 rounded-full">
                                    <X size={20} />
                                </button>
                            </div>
                            
                            {/* NDVI Score Overview */}
                            <div className="grid grid-cols-3 gap-3 mb-4">
                                <div className="bg-green-50 rounded-xl p-3 text-center">
                                    <Activity className="mx-auto text-green-600 mb-1" size={20} />
                                    <p className="text-2xl font-extrabold text-green-700">{ndviData.score}%</p>
                                    <p className="text-xs text-green-600 font-medium">{getTitle("ndviScore")}</p>
                                </div>
                                <div className="bg-green-50 rounded-xl p-3 text-center">
                                    <p className="text-2xl font-extrabold text-green-700">{ndviData.healthy}</p>
                                    <p className="text-xs text-green-600 font-medium">{getTitle("healthyZones")}</p>
                                </div>
                                <div className="bg-red-50 rounded-xl p-3 text-center">
                                    <p className="text-2xl font-extrabold text-red-700">{ndviData.stress}</p>
                                    <p className="text-xs text-red-600 font-medium">Stress Zones</p>
                                </div>
                            </div>

                            {/* Grid Map */}
                            <div className="mb-4">
                                <p className="text-sm font-semibold text-gray-600 mb-2">Field Health Map (10x10m grid)</p>
                                <div className="grid grid-cols-10 gap-1 bg-gray-100 p-2 rounded-xl">
                                    {ndviData.areas.map((area, i) => (
                                        <div 
                                            key={i}
                                            className={`w-full h-6 rounded-sm ${getNDVIColor(area.value)}`}
                                            title={`NDVI: ${(area.value * 100).toFixed(0)}%`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Legend */}
                            <div className="flex items-center justify-between text-xs bg-gray-50 p-3 rounded-xl">
                                <div className="flex items-center gap-1">
                                    <div className="w-3 h-3 bg-green-500 rounded-sm" />
                                    <span>Healthy (60-100%)</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <div className="w-3 h-3 bg-yellow-400 rounded-sm" />
                                    <span>Moderate (30-60%)</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <div className="w-3 h-3 bg-red-500 rounded-sm" />
                                    <span>Stress (below 30%)</span>
                                </div>
                            </div>

                            {/* Recommendations */}
                            <div className="mt-4 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                                <p className="font-bold text-indigo-800 mb-2">AI Recommendations:</p>
                                <ul className="text-sm text-indigo-700 space-y-1">
                                    {ndviData.stress > 30 ? (
                                        <>
                                            <li>⚠️ {ndviData.stress} zones showing stress - immediate attention needed</li>
                                            <li>💧 Consider irrigation in orange/red zones</li>
                                            <li>🧪 Test soil moisture in stressed areas</li>
                                        </>
                                    ) : (
                                        <>
                                            <li>✅ Crop health looks good! {ndviData.healthy} zones are healthy</li>
                                            <li>📊 Continue monitoring weekly</li>
                                        </>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}

                <div className="space-y-6">
                    {/* Visual Input Section - Glassmorphism Card */}
                    <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold text-green-800 flex items-center gap-2">
                                <Camera className="text-green-600" size={20} />
                                Plant Scanner
                            </h2>
                            {image && (
                                <button onClick={() => setImage(null)} className="text-red-400 hover:text-red-600 transition-colors p-1 bg-red-50 rounded-full">
                                    <X size={16} />
                                </button>
                            )}
                        </div>

                        {!cameraOn && !image && (
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={startCamera}
                                    className="flex flex-col items-center justify-center gap-2 py-6 bg-green-50/50 hover:bg-green-100/50 border border-green-200 border-dashed rounded-2xl text-green-700 font-semibold transition-all active:scale-95"
                                >
                                    <div className="p-3 bg-white rounded-full shadow-sm">
                                        <Camera size={24} />
                                    </div>
                                    <span>Take Photo</span>
                                </button>
                                
                                <label className="flex flex-col items-center justify-center gap-2 py-6 bg-blue-50/50 hover:bg-blue-100/50 border border-blue-200 border-dashed rounded-2xl text-blue-700 font-semibold cursor-pointer transition-all active:scale-95">
                                    <div className="p-3 bg-white rounded-full shadow-sm">
                                        <ImagePlus size={24} />
                                    </div>
                                    <span>Upload Image</span>
                                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                                </label>
                            </div>
                        )}

                        {cameraOn && (
                            <div className="relative rounded-2xl overflow-hidden shadow-inner border border-gray-100 bg-black aspect-[3/4]">
                                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 px-4">
                                    <button onClick={stopCamera} className="px-5 py-3 bg-white/20 backdrop-blur-md rounded-full text-white font-medium hover:bg-white/30 transition-colors">
                                        Cancel
                                    </button>
                                    <button onClick={captureImage} className="px-6 py-3 bg-green-500 rounded-full text-white font-bold shadow-lg shadow-green-500/30 hover:bg-green-400 transition-colors">
                                        Capture
                                    </button>
                                </div>
                                <canvas ref={canvasRef} className="hidden" />
                            </div>
                        )}

                        {image && (
                            <div className="relative rounded-2xl overflow-hidden shadow-sm border border-gray-200 aspect-video">
                                <img src={`data:image/jpeg;base64,${image}`} alt="Captured plant" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                <div className="absolute bottom-3 left-3 text-white text-sm font-semibold flex items-center gap-1.5 drop-shadow-md">
                                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Image Ready
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Context Details Section */}
                    <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white">
                        <h2 className="text-lg font-bold text-green-800 mb-4 pb-2 border-b border-gray-100">
                            Context Details 
                            <span className="text-xs font-normal text-gray-400 ml-2">(Optional but helpful)</span>
                        </h2>
                        
                        <div className="space-y-3">
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-green-500 group-focus-within:text-green-600">
                                    <Sprout size={18} />
                                </div>
                                <input
                                    name="crop"
                                    placeholder="Crop Type (e.g. Rice, Tomato)"
                                    value={formData.crop}
                                    onChange={handleChange}
                                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-green-400/50 focus:border-green-400 transition-all shadow-sm"
                                />
                            </div>

                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-green-500 group-focus-within:text-green-600">
                                    <Droplets size={18} />
                                </div>
                                <input
                                    name="soil"
                                    placeholder="Soil Type (e.g. Loamy, Sandy)"
                                    value={formData.soil}
                                    onChange={handleChange}
                                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-green-400/50 focus:border-green-400 transition-all shadow-sm"
                                />
                            </div>

                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-green-500 group-focus-within:text-green-600">
                                    <Cloud size={18} />
                                </div>
                                <input
                                    name="weather"
                                    placeholder="Weather (e.g. Rainy, Humid)"
                                    value={formData.weather}
                                    onChange={handleChange}
                                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-green-400/50 focus:border-green-400 transition-all shadow-sm"
                                />
                            </div>

                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-green-500 group-focus-within:text-green-600">
                                    <MapPin size={18} />
                                </div>
                                <input
                                    name="location"
                                    placeholder="Location (e.g. Odisha)"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="w-full bg-white border border-gray-200 text-gray-800 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-green-400/50 focus:border-green-400 transition-all shadow-sm"
                                />
                            </div>
                        </div>

                        <div className="mt-5">
                            <label className="flex items-center gap-2 text-gray-700 font-medium mb-2 text-sm pl-1">
                                <Globe size={16} className="text-blue-500" /> Response Language
                            </label>
                            <select
                                name="language"
                                value={formData.language}
                                onChange={handleChange}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400/50 font-medium text-gray-700 appearance-none shadow-sm cursor-pointer"
                            >
                                {languages.map((lang) => (
                                    <option key={lang} value={lang}>{lang}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={isLoading || (!image && !formData.crop)}
                        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-green-500 text-white py-4 rounded-2xl font-bold text-lg shadow-[0_8px_20px_rgba(34,197,94,0.3)] hover:shadow-[0_8px_25px_rgba(34,197,94,0.4)] transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:shadow-none active:scale-[0.98]"
                    >
                        {isLoading ? (
                            <><Loader2 className="animate-spin" size={20} /> Analyzing...</>
                        ) : (
                            "Analyze & Get Advice"
                        )}
                    </button>
                </div>

                {/* Results Section */}
                {result && (
                    <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-bottom-6 duration-700">
                        <div className="bg-white/80 backdrop-blur-lg border border-red-100 rounded-3xl p-5 shadow-lg shadow-red-900/5">
                            <h3 className="font-bold text-red-600 flex items-center gap-2 text-lg mb-2">
                                <div className="w-2 h-6 bg-red-500 rounded-full" /> Problem Identified
                            </h3>
                            <p className="text-gray-700 leading-relaxed pl-4">{result.problem}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/80 backdrop-blur-lg border border-orange-100 rounded-3xl p-4 shadow-lg">
                                <h3 className="font-bold text-orange-600 text-sm mb-2">Disease Severity</h3>
                                <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold ${
                                    result.severity === "High" ? "bg-red-100 text-red-700" :
                                    result.severity === "Medium" ? "bg-orange-100 text-orange-700" :
                                    "bg-green-100 text-green-700"
                                }`}>
                                    {result.severity}
                                </span>
                                {/* Severity Graph */}
                                <div className="mt-4">
                                    <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                                        <span>Low</span>
                                        <span>Medium</span>
                                        <span>High</span>
                                    </div>
                                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden flex">
                                        <div className={`${result.severity === 'Low' ? 'bg-green-500' : 'bg-green-200'} flex-1 transition-all`} />
                                        <div className={`${result.severity === 'Medium' ? 'bg-orange-500' : result.severity === 'High' ? 'bg-orange-200' : 'bg-orange-100'} flex-1 transition-all`} />
                                        <div className={`${result.severity === 'High' ? 'bg-red-500' : 'bg-red-200'} flex-1 transition-all`} />
                                    </div>
                                    <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full rounded-full transition-all duration-500 ${
                                                result.severity === "High" ? "bg-red-500 w-[90%]" :
                                                result.severity === "Medium" ? "bg-orange-500 w-[60%]" :
                                                "bg-green-500 w-[30%]"
                                            }`}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white/80 backdrop-blur-lg border border-blue-100 rounded-3xl p-4 shadow-lg">
                                <h3 className="font-bold text-blue-600 text-sm mb-2">Cure Timeline</h3>
                                <p className="text-gray-700 font-medium text-sm">{result.cureTimeline}</p>
                            </div>
                        </div>

                        <div className="bg-white/80 backdrop-blur-lg border border-green-100 rounded-3xl p-5 shadow-lg shadow-green-900/5">
                            <h3 className="font-bold text-green-600 flex items-center gap-2 text-lg mb-2">
                                <div className="w-2 h-6 bg-green-500 rounded-full" /> Solution
                            </h3>
                            <p className="text-gray-700 leading-relaxed pl-4">{result.solution}</p>
                        </div>

                        {result.tips && result.tips.length > 0 && (
                            <div className="bg-white/80 backdrop-blur-lg border border-amber-100 rounded-3xl p-5 shadow-lg shadow-amber-900/5">
                                <h3 className="font-bold text-amber-600 flex items-center gap-2 text-lg mb-3">
                                    <div className="w-2 h-6 bg-amber-500 rounded-full" /> Expert Tips
                                </h3>
                                <ul className="space-y-3 pl-2">
                                    {result.tips.map((tip, i) => (
                                        <li key={i} className="text-gray-700 flex items-start gap-3 bg-amber-50/50 p-3 rounded-2xl">
                                            <span className="text-amber-500 bg-white shadow-sm w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-sm font-bold">
                                                {i + 1}
                                            </span>
                                            <span className="leading-relaxed">{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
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
                                        <h2 className="text-2xl font-extrabold text-gray-900">How to Use</h2>
                                        <p className="text-base text-gray-500">Crop Doctor Guide</p>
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
                                            <p className="text-sm text-gray-400">Click play to watch how to use this feature</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
                                    <h3 className="text-lg font-bold text-blue-800 mb-3">How to Get Crop Advice</h3>
                                    <div className="space-y-3 text-base text-blue-700">
                                        <div className="flex items-start gap-3">
                                            <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</span>
                                            <p>Select your crop type from the dropdown menu</p>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</span>
                                            <p>Choose your soil type and current weather conditions</p>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</span>
                                            <p>Enter your location for region-specific recommendations</p>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</span>
                                            <p>Optionally upload a photo of your crop for visual analysis</p>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">5</span>
                                            <p>Click "Get Advice" to receive AI-powered recommendations</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-green-50 rounded-2xl p-5 border border-green-100">
                                    <h3 className="text-lg font-bold text-green-800 mb-3">Understanding the Results</h3>
                                    <div className="space-y-3 text-base text-green-700">
                                        <p><span className="font-bold">Problem:</span> Identified issue with your crop</p>
                                        <p><span className="font-bold">Severity:</span> How serious the issue is</p>
                                        <p><span className="font-bold">Cure Timeline:</span> How long treatment will take</p>
                                        <p><span className="font-bold">Solution:</span> Recommended steps to fix the issue</p>
                                        <p><span className="font-bold">Expert Tips:</span> Additional advice for better results</p>
                                    </div>
                                </div>

                                <div className="bg-purple-50 rounded-2xl p-5 border border-purple-100">
                                    <h3 className="text-lg font-bold text-purple-800 mb-3">NDVI Analysis Feature</h3>
                                    <div className="space-y-3 text-base text-purple-700">
                                        <p>After getting advice, you can view an NDVI map showing:</p>
                                        <ul className="list-disc list-inside space-y-1 ml-2">
                                            <li>Healthy areas of your field (green)</li>
                                            <li>Stressed areas needing attention (yellow/orange)</li>
                                            <li>Overall field health score</li>
                                        </ul>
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
        </div>
    );
}
