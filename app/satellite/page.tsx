"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Satellite, Activity, MapPin, Info, X, Droplets, Thermometer, Leaf, HelpCircle, Play, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import dynamic from "next/dynamic";

const MapContainer = dynamic(() => import("react-leaflet").then(mod => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then(mod => mod.TileLayer), { ssr: false });
const CircleMarker = dynamic(() => import("react-leaflet").then(mod => mod.CircleMarker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then(mod => mod.Popup), { ssr: false });

interface ZoneData {
    id: string;
    name: string;
    state: string;
    lat: number;
    lng: number;
    ndviScore: number;
    cropStatus: string;
    moisture: string;
    temperature: string;
    recommendation: string;
    healthyZones: number;
    stressZones: number;
}

const generateHistoricalData = (daysAgo: number): ZoneData[] => {
    const baseVariation = daysAgo === 7 ? 0 : Math.random() * 10 - 5;
    
    return [
        { id: "punjab", name: "Punjab", state: "Punjab", lat: 31.1471, lng: 75.3412, ndviScore: Math.max(50, Math.min(95, 78 + baseVariation)), cropStatus: "Healthy", moisture: daysAgo === 7 ? "65%" : "60%", temperature: daysAgo === 7 ? "28°C" : "30°C", recommendation: "Continue current irrigation schedule", healthyZones: Math.max(50, Math.min(95, 85 + baseVariation)), stressZones: Math.max(5, Math.min(50, 15 - baseVariation)) },
        { id: "haryana", name: "Haryana", state: "Haryana", lat: 29.0588, lng: 76.0856, ndviScore: Math.max(50, Math.min(95, 72 + baseVariation)), cropStatus: "Healthy", moisture: daysAgo === 7 ? "60%" : "55%", temperature: daysAgo === 7 ? "30°C" : "32°C", recommendation: "Monitor for pest activity", healthyZones: Math.max(50, Math.min(95, 78 + baseVariation)), stressZones: Math.max(5, Math.min(50, 22 - baseVariation)) },
        { id: "up", name: "Uttar Pradesh", state: "Uttar Pradesh", lat: 26.8467, lng: 80.9462, ndviScore: Math.max(50, Math.min(95, 65 + baseVariation)), cropStatus: "Moderate", moisture: daysAgo === 7 ? "55%" : "50%", temperature: daysAgo === 7 ? "32°C" : "34°C", recommendation: "Increase irrigation in eastern districts", healthyZones: Math.max(50, Math.min(95, 68 + baseVariation)), stressZones: Math.max(5, Math.min(50, 32 - baseVariation)) },
        { id: "mp", name: "Madhya Pradesh", state: "Madhya Pradesh", lat: 22.9734, lng: 78.6569, ndviScore: Math.max(50, Math.min(95, 58 + baseVariation)), cropStatus: "Stress", moisture: daysAgo === 7 ? "45%" : "40%", temperature: daysAgo === 7 ? "34°C" : "36°C", recommendation: "Immediate water required - drought warning", healthyZones: Math.max(50, Math.min(95, 55 + baseVariation)), stressZones: Math.max(5, Math.min(50, 45 - baseVariation)) },
        { id: "maharashtra", name: "Maharashtra", state: "Maharashtra", lat: 19.7515, lng: 75.7139, ndviScore: Math.max(50, Math.min(95, 82 + baseVariation)), cropStatus: "Healthy", moisture: daysAgo === 7 ? "70%" : "75%", temperature: daysAgo === 7 ? "27°C" : "25°C", recommendation: "Ideal conditions for cotton harvest", healthyZones: Math.max(50, Math.min(95, 88 + baseVariation)), stressZones: Math.max(5, Math.min(50, 12 - baseVariation)) },
        { id: "gujarat", name: "Gujarat", state: "Gujarat", lat: 22.2587, lng: 71.1924, ndviScore: Math.max(50, Math.min(95, 70 + baseVariation)), cropStatus: "Healthy", moisture: daysAgo === 7 ? "58%" : "55%", temperature: daysAgo === 7 ? "31°C" : "33°C", recommendation: "Groundnut harvest progressing well", healthyZones: Math.max(50, Math.min(95, 75 + baseVariation)), stressZones: Math.max(5, Math.min(50, 25 - baseVariation)) },
        { id: "rajasthan", name: "Rajasthan", state: "Rajasthan", lat: 25.2767, lng: 74.2175, ndviScore: Math.max(50, Math.min(95, 45 + baseVariation + 5)), cropStatus: "High Stress", moisture: daysAgo === 7 ? "35%" : "30%", temperature: daysAgo === 7 ? "38°C" : "40°C", recommendation: "Critical - emergency irrigation needed", healthyZones: Math.max(50, Math.min(95, 40 + baseVariation)), stressZones: Math.max(5, Math.min(50, 60 - baseVariation)) },
        { id: "karnataka", name: "Karnataka", state: "Karnataka", lat: 15.3173, lng: 75.7139, ndviScore: Math.max(50, Math.min(95, 75 + baseVariation)), cropStatus: "Healthy", moisture: daysAgo === 7 ? "62%" : "65%", temperature: daysAgo === 7 ? "26°C" : "24°C", recommendation: "Rabi sowing conditions favorable", healthyZones: Math.max(50, Math.min(95, 80 + baseVariation)), stressZones: Math.max(5, Math.min(50, 20 - baseVariation)) },
        { id: "ap", name: "Andhra Pradesh", state: "Andhra Pradesh", lat: 15.9129, lng: 79.7400, ndviScore: Math.max(50, Math.min(95, 68 + baseVariation)), cropStatus: "Moderate", moisture: daysAgo === 7 ? "52%" : "48%", temperature: daysAgo === 7 ? "29°C" : "31°C", recommendation: "Watch for cyclonic weather", healthyZones: Math.max(50, Math.min(95, 70 + baseVariation)), stressZones: Math.max(5, Math.min(50, 30 - baseVariation)) },
        { id: "tn", name: "Tamil Nadu", state: "Tamil Nadu", lat: 11.1271, lng: 78.6569, ndviScore: Math.max(50, Math.min(95, 85 + baseVariation)), cropStatus: "Excellent", moisture: daysAgo === 7 ? "75%" : "80%", temperature: daysAgo === 7 ? "25°C" : "23°C", recommendation: "Excellent rice harvest expected", healthyZones: Math.max(50, Math.min(95, 92 + baseVariation)), stressZones: Math.max(5, Math.min(50, 8 - baseVariation)) },
        { id: "kerala", name: "Kerala", state: "Kerala", lat: 10.8505, lng: 76.2711, ndviScore: Math.max(50, Math.min(95, 80 + baseVariation)), cropStatus: "Healthy", moisture: daysAgo === 7 ? "80%" : "85%", temperature: daysAgo === 7 ? "24°C" : "22°C", recommendation: "Continue monsoon preparations", healthyZones: Math.max(50, Math.min(95, 86 + baseVariation)), stressZones: Math.max(5, Math.min(50, 14 - baseVariation)) },
        { id: "wb", name: "West Bengal", state: "West Bengal", lat: 22.9868, lng: 87.8550, ndviScore: Math.max(50, Math.min(95, 72 + baseVariation)), cropStatus: "Healthy", moisture: daysAgo === 7 ? "68%" : "70%", temperature: daysAgo === 7 ? "28°C" : "26°C", recommendation: "Boro paddy in good condition", healthyZones: Math.max(50, Math.min(95, 78 + baseVariation)), stressZones: Math.max(5, Math.min(50, 22 - baseVariation)) },
        { id: "odisha", name: "Odisha", state: "Odisha", lat: 20.9517, lng: 85.0985, ndviScore: Math.max(50, Math.min(95, 55 + baseVariation)), cropStatus: "Stress", moisture: daysAgo === 7 ? "42%" : "38%", temperature: daysAgo === 7 ? "33°C" : "35°C", recommendation: "Drought conditions - seek assistance", healthyZones: Math.max(50, Math.min(95, 50 + baseVariation)), stressZones: Math.max(5, Math.min(50, 50 - baseVariation)) },
        { id: "bihar", name: "Bihar", state: "Bihar", lat: 25.0961, lng: 85.3131, ndviScore: Math.max(50, Math.min(95, 62 + baseVariation)), cropStatus: "Moderate", moisture: daysAgo === 7 ? "50%" : "45%", temperature: daysAgo === 7 ? "30°C" : "32°C", recommendation: "Flood monitoring in Ganga basin", healthyZones: Math.max(50, Math.min(95, 65 + baseVariation)), stressZones: Math.max(5, Math.min(50, 35 - baseVariation)) },
        { id: "assam", name: "Assam", state: "Assam", lat: 26.2441, lng: 93.0102, ndviScore: Math.max(50, Math.min(95, 88 + baseVariation)), cropStatus: "Excellent", moisture: daysAgo === 7 ? "85%" : "90%", temperature: daysAgo === 7 ? "23°C" : "21°C", recommendation: "Tea production exceeds targets", healthyZones: Math.max(50, Math.min(95, 95 + baseVariation)), stressZones: Math.max(5, Math.min(50, 5 - baseVariation)) },
    ].map(zone => ({
        ...zone,
        ndviScore: Math.round(zone.ndviScore),
        healthyZones: Math.round(zone.healthyZones),
        stressZones: Math.round(zone.stressZones)
    }));
};

const indiaZones: ZoneData[] = [
    { id: "punjab", name: "Punjab", state: "Punjab", lat: 31.1471, lng: 75.3412, ndviScore: 78, cropStatus: "Healthy", moisture: "65%", temperature: "28°C", recommendation: "Continue current irrigation schedule", healthyZones: 85, stressZones: 15 },
    { id: "haryana", name: "Haryana", state: "Haryana", lat: 29.0588, lng: 76.0856, ndviScore: 72, cropStatus: "Healthy", moisture: "60%", temperature: "30°C", recommendation: "Monitor for pest activity", healthyZones: 78, stressZones: 22 },
    { id: "up", name: "Uttar Pradesh", state: "Uttar Pradesh", lat: 26.8467, lng: 80.9462, ndviScore: 65, cropStatus: "Moderate", moisture: "55%", temperature: "32°C", recommendation: "Increase irrigation in eastern districts", healthyZones: 68, stressZones: 32 },
    { id: "mp", name: "Madhya Pradesh", state: "Madhya Pradesh", lat: 22.9734, lng: 78.6569, ndviScore: 58, cropStatus: "Stress", moisture: "45%", temperature: "34°C", recommendation: "Immediate water required - drought warning", healthyZones: 55, stressZones: 45 },
    { id: "maharashtra", name: "Maharashtra", state: "Maharashtra", lat: 19.7515, lng: 75.7139, ndviScore: 82, cropStatus: "Healthy", moisture: "70%", temperature: "27°C", recommendation: "Ideal conditions for cotton harvest", healthyZones: 88, stressZones: 12 },
    { id: "gujarat", name: "Gujarat", state: "Gujarat", lat: 22.2587, lng: 71.1924, ndviScore: 70, cropStatus: "Healthy", moisture: "58%", temperature: "31°C", recommendation: "Groundnut harvest progressing well", healthyZones: 75, stressZones: 25 },
    { id: "rajasthan", name: "Rajasthan", state: "Rajasthan", lat: 25.2767, lng: 74.2175, ndviScore: 45, cropStatus: "High Stress", moisture: "35%", temperature: "38°C", recommendation: "Critical - emergency irrigation needed", healthyZones: 40, stressZones: 60 },
    { id: "karnataka", name: "Karnataka", state: "Karnataka", lat: 15.3173, lng: 75.7139, ndviScore: 75, cropStatus: "Healthy", moisture: "62%", temperature: "26°C", recommendation: "Rabi sowing conditions favorable", healthyZones: 80, stressZones: 20 },
    { id: "ap", name: "Andhra Pradesh", state: "Andhra Pradesh", lat: 15.9129, lng: 79.7400, ndviScore: 68, cropStatus: "Moderate", moisture: "52%", temperature: "29°C", recommendation: "Watch for cyclonic weather", healthyZones: 70, stressZones: 30 },
    { id: "tn", name: "Tamil Nadu", state: "Tamil Nadu", lat: 11.1271, lng: 78.6569, ndviScore: 85, cropStatus: "Excellent", moisture: "75%", temperature: "25°C", recommendation: "Excellent rice harvest expected", healthyZones: 92, stressZones: 8 },
    { id: "kerala", name: "Kerala", state: "Kerala", lat: 10.8505, lng: 76.2711, ndviScore: 80, cropStatus: "Healthy", moisture: "80%", temperature: "24°C", recommendation: "Continue monsoon preparations", healthyZones: 86, stressZones: 14 },
    { id: "wb", name: "West Bengal", state: "West Bengal", lat: 22.9868, lng: 87.8550, ndviScore: 72, cropStatus: "Healthy", moisture: "68%", temperature: "28°C", recommendation: "Boro paddy in good condition", healthyZones: 78, stressZones: 22 },
    { id: "odisha", name: "Odisha", state: "Odisha", lat: 20.9517, lng: 85.0985, ndviScore: 55, cropStatus: "Stress", moisture: "42%", temperature: "33°C", recommendation: "Drought conditions - seek assistance", healthyZones: 50, stressZones: 50 },
    { id: "bihar", name: "Bihar", state: "Bihar", lat: 25.0961, lng: 85.3131, ndviScore: 62, cropStatus: "Moderate", moisture: "50%", temperature: "30°C", recommendation: "Flood monitoring in Ganga basin", healthyZones: 65, stressZones: 35 },
    { id: "assam", name: "Assam", state: "Assam", lat: 26.2441, lng: 93.0102, ndviScore: 88, cropStatus: "Excellent", moisture: "85%", temperature: "23°C", recommendation: "Tea production exceeds targets", healthyZones: 95, stressZones: 5 },
];

function getNDVIColor(score: number): string {
    if (score >= 80) return "#22c55e";
    if (score >= 65) return "#4ade80";
    if (score >= 50) return "#facc15";
    if (score >= 35) return "#f97316";
    return "#ef4444";
}

function getStatusLabel(score: number): string {
    if (score >= 80) return "Excellent";
    if (score >= 65) return "Healthy";
    if (score >= 50) return "Moderate";
    if (score >= 35) return "Stress";
    return "Critical";
}

export default function SatelliteHealthPage() {
    const router = useRouter();
    const { t, language } = useLanguage();
    const [selectedZone, setSelectedZone] = useState<ZoneData | null>(null);
    const [isClient, setIsClient] = useState(false);
    const [showHelp, setShowHelp] = useState(false);
    const [timeRange, setTimeRange] = useState<number>(7);
    const [selectedDate, setSelectedDate] = useState<string>("");
    const [zones, setZones] = useState<ZoneData[]>(generateHistoricalData(7));

    useEffect(() => {
        setIsClient(true);
        const today = new Date();
        const date = new Date();
        date.setDate(today.getDate() - 7);
        setSelectedDate(date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }));
    }, []);

    useEffect(() => {
        const today = new Date();
        const date = new Date();
        date.setDate(today.getDate() - timeRange);
        setSelectedDate(date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }));
        setZones(generateHistoricalData(timeRange));
    }, [timeRange]);

    const avgScore = Math.round(zones.reduce((sum, z) => sum + z.ndviScore, 0) / zones.length);
    const healthyCount = zones.filter(z => z.ndviScore >= 65).length;
    const stressCount = zones.filter(z => z.ndviScore < 50).length;

    const isRegional = language !== "en";

    const titles = {
        en: { main: "Satellite Crop Health", subtitle: "Real-time NDVI analysis of India", mapTitle: "India Crop Health Map", stateAnalysis: "State-wise Analysis", howCalculated: "How NDVI is Calculated", formula: "NDVI Formula:", nir: "NIR", red: "Red", higherValues: "Higher values", range: "NDVI ranges from", healthyCrop: "Healthy Crop", sparseVeg: "Sparse Vegetation", bareSoil: "Bare Soil", waterClouds: "Water/Clouds", timePeriod: "Time Period", last7Days: "7 Days", last30Days: "30 Days" },
        hi: { main: "सैटेलाइट फसल स्वास्थ्य", subtitle: "भारत का रियल-टाइम एनडीवीआई विश्लेषण", mapTitle: "भारत फसल स्वास्थ्य मानचित्र", stateAnalysis: "राज्यवार विश्लेषण", howCalculated: "एनडीवीआई की गणना कैसे होती है", formula: "एनडीवीआई सूत्र:", nir: "एनआईआर", red: "लाल", higherValues: "उच्च मान", range: "एनडीवीआई की सीमा है", healthyCrop: "स्वस्थ फसल", sparseVeg: "विरल वनस्पति", bareSoil: "नंगी मिट्टी", waterClouds: "जल/बादल", timePeriod: "समय अवधि", last7Days: "7 दिन", last30Days: "30 दिन" },
        or: { main: "ସାଟେଲାଇଟ୍ ଫସଲ ସ୍ଵାସ୍ଥ୍ୟ", subtitle: "ଭାରତର ରିଆଲ-ଟାਈਮ NDVI ବିଶ୍ଳେଷਣ", mapTitle: "ଭାରତ ଫସଲ ସ୍ଵାସ୍ଥ୍ୟ ମାନଚିତ୍ਰ", stateAnalysis: "ରାଜ୍ୟ ଅନୁସାਰେ ବିଶ୍ଳେ਷ਣ", howCalculated: "NDVI କିପାਰਿ ଗଣନା ହୁଏ", formula: "NDVI ସୂତ୍ਰ:", nir: "NIR", red: "ଲାଲ", higherValues: "ଉଚ୍ଚ ମାਨ", range: "NDVI ରange", healthyCrop: "ସ୍ଵାସ୍ਥ ଫସਲ", sparseVeg: "ବିରଳ ବନਸ\u094d\u092a\u0924\u093f", bareSoil: "ନଗ\u094d\u0928 ମ\u093e\u091f\u0940", waterClouds: "ଜ\u0932/ମ\u0947\u0918", timePeriod: "ସମୟ ଅବଧି", last7Days: "7 ଦିନ", last30Days: "30 ଦିନ" },
        te: { main: " satellites crop health", subtitle: "NDVI analysis", mapTitle: "India crop health map", stateAnalysis: "State-wise analysis", howCalculated: "How NDVI is calculated", formula: "NDVI formula:", nir: "NIR", red: "Red", higherValues: "Higher values", range: "NDVI range", healthyCrop: "Healthy crop", sparseVeg: "Sparse vegetation", bareSoil: "Bare soil", waterClouds: "Water/Clouds", timePeriod: "Time Period", last7Days: "7 Days", last30Days: "30 Days" },
        ta: { main: "தோட்டக் கலை", subtitle: "NDVI பகுப்பாய்வு", mapTitle: "பயிர் ஆரோக்கிய வரைபடம்", stateAnalysis: "மாநில வாரியான பகுப்பாய்வு", howCalculated: "NDVI கணக்கிடப்படும் முறை", formula: "NDVI சூத்திரம்:", nir: "NIR", red: "Red", higherValues: "உயர் மதிப்புகள்", range: "NDVI வரம்பு", healthyCrop: "ஆரோக்கியமான பயிர்", sparseVeg: "மெலிந்த தாவரம்", bareSoil: "நaked மண்", waterClouds: "நீர்/மேகங்கள்", timePeriod: "Time Period", last7Days: "7 Days", last30Days: "30 Days" },
        bn: { main: "স্যাটেলাইট ফসল স্বাস্থ্য", subtitle: "রিয়েল-টাইম NDVI বিশ্লেষণ", mapTitle: "ভারত ফসল স্বাস্থ্য ম্যাপ", stateAnalysis: "রাজ্য অনুযায়ী বিশ্লেষণ", howCalculated: "NDVI কীভাবে গণনা করা হয়", formula: "NDVI সূত্র:", nir: "NIR", red: "লাল", higherValues: "উচ্চ মান", range: "NDVI পরিসর", healthyCrop: "স্বাস্থ্যকর ফসল", sparseVeg: "ঘন উদ্ভিদ", bareSoil: "নগ্ন মাটি", waterClouds: "জল/মেঘ", timePeriod: "সময়কাল", last7Days: "7 দিন", last30Days: "30 দিন" },
        mr: { main: "सॅटेलाइट पिक आरोग्य", subtitle: "रिअल-टाइम NDVI विश्लेषण", mapTitle: "भारत पिक आरोग्य नकाशा", stateAnalysis: "राज्यानुसार विश्लेषण", howCalculated: "NDVI कशी गणना केली जाते", formula: "NDVI सूत्र:", nir: "NIR", red: "लाल", higherValues: "उच्च मूल्ये", range: "NDVI श्रेणी", healthyCrop: "आरोग्यदायक पिक", sparseVeg: "विरळ वनस्पती", bareSoil: "आच्छादित जमीन", waterClouds: "पाणी/मेघ", timePeriod: "कालावधी", last7Days: "7 दिवस", last30Days: "30 दिवस" },
        kn: { main: "ಸ್ಯಾಟೆಲೈಟ್ ಬೆಳೆ ಆರೋಗ್ಯ", subtitle: "Real-time NDVI ವಿಶ್ಲೇಷಣೆ", mapTitle: "ಭಾರತ ಬೆಳೆ ಆರೋಗ್ಯ ನಕ್ಷೆ", stateAnalysis: "ರಾಜ್ಯವಾರು ವಿಶ್ಲೇಷಣೆ", howCalculated: "NDVI ಹೇಗೆ ಲೆಕ್ಕ ಮಾಡುತ್ತಾರೆ", formula: "NDVI ಸೂತ್ರ:", nir: "NIR", red: "ಕೆಂಪು", higherValues: "ಹೆಚ್ಚಿನ ಮೌಲ್ಯಗಳು", range: "NDVI ವ್ಯಾಪ್ತಿ", healthyCrop: "ಆರೋಗ್ಯಕರ ಬೆಳೆ", sparseVeg: "ವಿರಳ ಸಸ್ಯ", bareSoil: "ಬರಿ ನೆಲ", waterClouds: "ನೀರು/ಮಬ್ಬು", timePeriod: "ಸಮಯ ಅವಧಿ", last7Days: "7 ದಿನಗಳು", last30Days: "30 ದಿನಗಳು" },
        gu: { main: "સેટેલાઇટ પાક આરોગ્ય", subtitle: "Real-time NDVI વિશ્લેષણ", mapTitle: "ભારત પાક આરોગ્ય નક્શો", stateAnalysis: "રાજ્ય પ્રમાણે વિશ્લેષણ", howCalculated: "NDVI કેવી રીતે ગણાય છે", formula: "NDVI સૂત્ર:", nir: "NIR", red: "લાલ", higherValues: "ઉચ્ચ મૂલ્યો", range: "NDVI શ્રેણી", healthyCrop: "સ્વાસ્થ્યકારક પાક", sparseVeg: "વિરલ વનસ્પતિ", bareSoil: "નગ્ન જમીન", waterClouds: "પાણી/વાદળ", timePeriod: "સમય ગાળો", last7Days: "7 દિવસ", last30Days: "30 દિવસ" }
    };

    const getTitle = (key: keyof typeof titles.en) => titles[language]?.[key] || titles.en[key];

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 pb-32">
            <div className="max-w-5xl mx-auto p-6">
                <div className="flex items-center justify-between mb-6 pt-4">
                    <button 
                        onClick={() => router.push('/dashboard')} 
                        className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 hover:bg-indigo-50 transition-colors shadow-md"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <button 
                        onClick={() => setShowHelp(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-xl font-semibold hover:bg-indigo-200 transition-colors"
                    >
                        <HelpCircle size={18} />
                        Help
                    </button>
                </div>

                <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl shadow-lg mb-3">
                        <Satellite size={32} className="text-white" />
                    </div>
                    <h1 className="text-2xl font-extrabold text-gray-900">{getTitle("main")}</h1>
                    <p className="text-gray-600 font-medium">{getTitle("subtitle")}</p>
                </div>

                {/* Time Range Slider with Gradient */}
                <div className="bg-white rounded-2xl p-5 shadow-lg border border-indigo-100 mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <Calendar size={20} className="text-indigo-600" />
                            <span className="font-bold text-gray-800">{getTitle("timePeriod")}</span>
                        </div>
                        <div className="px-3 py-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg">
                            <span className="text-sm font-bold text-white">
                                {selectedDate || "Loading..."}
                            </span>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setTimeRange(7)}
                            className={`px-4 py-2 rounded-lg font-bold transition-all ${
                                timeRange === 7 
                                ? "bg-green-500 text-white shadow-lg" 
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                        >
                            7D
                        </button>
                        <button
                            onClick={() => setTimeRange(14)}
                            className={`px-4 py-2 rounded-lg font-bold transition-all ${
                                timeRange === 14 
                                ? "bg-yellow-500 text-white shadow-lg" 
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                        >
                            14D
                        </button>
                        <button
                            onClick={() => setTimeRange(21)}
                            className={`px-4 py-2 rounded-lg font-bold transition-all ${
                                timeRange === 21 
                                ? "bg-orange-500 text-white shadow-lg" 
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                        >
                            21D
                        </button>
                        <button
                            onClick={() => setTimeRange(30)}
                            className={`px-4 py-2 rounded-lg font-bold transition-all ${
                                timeRange === 30 
                                ? "bg-red-500 text-white shadow-lg" 
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                        >
                            30D
                        </button>
                    </div>
                    
                    {/* Labels */}
                    <div className="flex justify-between mt-4 text-xs text-gray-500 font-semibold">
                        <span>{getTitle("last7Days")}</span>
                        <span>{getTitle("last30Days")}</span>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-6">
                    <div className="bg-white rounded-2xl p-4 shadow-lg border border-indigo-100 text-center">
                        <Activity className="mx-auto text-indigo-600 mb-2" size={24} />
                        <p className="text-2xl font-extrabold text-gray-900">{avgScore}%</p>
                        <p className="text-xs text-gray-500 font-semibold">Avg NDVI</p>
                    </div>
                    <div className="bg-white rounded-2xl p-4 shadow-lg border border-green-100 text-center">
                        <p className="text-2xl font-extrabold text-green-600">{healthyCount}</p>
                        <p className="text-xs text-gray-500 font-semibold">{isRegional ? "Healthy" : "Healthy"}</p>
                    </div>
                    <div className="bg-white rounded-2xl p-4 shadow-lg border border-red-100 text-center">
                        <p className="text-2xl font-extrabold text-red-600">{stressCount}</p>
                        <p className="text-xs text-gray-500 font-semibold">{isRegional ? "Stress" : "Stress"}</p>
                    </div>
                </div>

                <div className="bg-white rounded-3xl p-5 shadow-lg border border-gray-100 mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                            <MapPin className="text-indigo-600" />
                            {getTitle("mapTitle")}
                        </h2>
                    </div>
                    
                    <div className="flex items-center gap-3 mb-4 flex-wrap">
                        <span className="flex items-center gap-1 text-xs font-semibold"><div className="w-3 h-3 bg-green-500 rounded-full"></div>Excellent</span>
                        <span className="flex items-center gap-1 text-xs font-semibold"><div className="w-3 h-3 bg-green-400 rounded-full"></div>Healthy</span>
                        <span className="flex items-center gap-1 text-xs font-semibold"><div className="w-3 h-3 bg-yellow-400 rounded-full"></div>Moderate</span>
                        <span className="flex items-center gap-1 text-xs font-semibold"><div className="w-3 h-3 bg-orange-500 rounded-full"></div>Stress</span>
                        <span className="flex items-center gap-1 text-xs font-semibold"><div className="w-3 h-3 bg-red-500 rounded-full"></div>Critical</span>
                    </div>

                    {isClient && (
                        <div className="h-[500px] rounded-2xl overflow-hidden border-2 border-gray-200 shadow-inner">
                            <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
                            <style>{`
                                .leaflet-control-zoom a {
                                    background-color: white !important;
                                    color: #333 !important;
                                    border: 2px solid #ccc !important;
                                    font-weight: bold !important;
                                }
                                .leaflet-control-zoom a:hover {
                                    background-color: #f0f0f0 !important;
                                }
                                .leaflet-popup-content-wrapper {
                                    border-radius: 12px;
                                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                                }
                                .leaflet-popup-close-button {
                                    color: #333 !important;
                                    font-size: 20px !important;
                                    font-weight: bold !important;
                                    padding: 6px 8px !important;
                                }
                                .leaflet-popup-close-button:hover {
                                    color: #000 !important;
                                    background: #f0f0f0 !important;
                                    border-radius: 50%;
                                }
                            `}</style>
                            <MapContainer 
                                center={[22.5, 82]} 
                                zoom={5} 
                                style={{ height: "100%", width: "100%" }}
                                scrollWheelZoom={false}
                                zoomControl={true}
                            >
                                <TileLayer
                                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                                />
                                {zones.map((zone) => (
                                    <CircleMarker
                                        key={zone.id}
                                        center={[zone.lat, zone.lng]}
                                        radius={18}
                                        pathOptions={{
                                            fillColor: getNDVIColor(zone.ndviScore),
                                            fillOpacity: 0.85,
                                            color: "white",
                                            weight: 3
                                        }}
                                        eventHandlers={{
                                            click: () => setSelectedZone(zone),
                                        }}
                                    >
                                        <Popup>
                                            <div className="text-center p-2">
                                                <p className="font-bold text-gray-900 text-lg">{zone.name}</p>
                                                <p className="text-sm text-gray-600">NDVI: {zone.ndviScore}% - {getStatusLabel(zone.ndviScore)}</p>
                                            </div>
                                        </Popup>
                                    </CircleMarker>
                                ))}
                            </MapContainer>
                        </div>
                    )}
                    
                    <p className="text-xs text-gray-400 mt-3 text-center font-medium">Tap on any marker to view state details</p>
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 mb-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-5 flex items-center gap-3">
                        <Leaf size={24} className="text-green-600" />
                        {getTitle("stateAnalysis")}
                        <span className="ml-auto text-sm bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-full font-semibold">
                            {indiaZones.length} {isRegional ? "States" : "States"}
                        </span>
                    </h3>
                    <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
                        {zones
                            .sort((a, b) => b.ndviScore - a.ndviScore)
                            .map((zone, index) => {
                                const color = getNDVIColor(zone.ndviScore);
                                return (
                                    <button
                                        key={zone.id}
                                        onClick={() => setSelectedZone(zone)}
                                        className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white hover:from-indigo-50 hover:to-white rounded-2xl transition-all shadow-sm hover:shadow-md border border-gray-100 hover:border-indigo-200"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div 
                                                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-extrabold text-sm shadow-md"
                                                style={{ backgroundColor: color }}
                                            >
                                                {zone.ndviScore}
                                            </div>
                                            <div className="text-left">
                                                <p className="font-bold text-gray-800">{zone.name}</p>
                                                <p className="text-xs text-gray-500">{zone.state}</p>
                                            </div>
                                        </div>
                                        <div className="text-right flex items-center gap-2">
                                            <div>
                                                <p 
                                                    className="text-sm font-bold"
                                                    style={{ color }}
                                                >
                                                    {getStatusLabel(zone.ndviScore)}
                                                </p>
                                                <p className="text-xs text-gray-400">{zone.cropStatus}</p>
                                            </div>
                                            <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                                <div 
                                                    className="h-full rounded-full"
                                                    style={{ width: `${zone.ndviScore}%`, backgroundColor: color }}
                                                />
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                    </div>
                </div>

                <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 rounded-3xl p-6 shadow-xl">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                            <Satellite size={24} className="text-white" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-white">{getTitle("howCalculated")}</h3>
                            <p className="text-xs text-indigo-200">Normalized Difference Vegetation Index</p>
                        </div>
                    </div>
                    
                    <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                        <p className="text-base font-bold text-white mb-3">{getTitle("formula")}</p>
                        <p className="text-3xl font-extrabold text-yellow-300 text-center py-5 bg-black/20 rounded-xl">
                            NDVI = (NIR - Red) / (NIR + Red)
                        </p>
                        <div className="mt-4 space-y-3 text-base text-indigo-100">
                            <div className="flex items-start gap-3">
                                <span className="font-bold text-green-300 bg-green-500/20 px-3 py-1 rounded">{getTitle("nir")}</span>
                                <span className="text-white">=</span>
                                <span>Near-Infrared light reflected by healthy vegetation</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="font-bold text-red-300 bg-red-500/20 px-3 py-1 rounded">{getTitle("red")}</span>
                                <span className="text-white">=</span>
                                <span>Red light absorbed by chlorophyll</span>
                            </div>
                            <div className="mt-4 pt-4 border-t border-white/20">
                                <p className="text-sm">
                                    <span className="font-bold text-green-300">{getTitle("higherValues")}</span> indicate healthier crops with more biomass.
                                    {getTitle("range")} <span className="font-bold text-white">-1 to +1</span>.
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="mt-4 grid grid-cols-2 gap-4">
                        <div className="bg-white/10 rounded-xl p-4 text-center border border-white/10">
                            <p className="text-xl font-bold text-green-300">0.6 - 1.0</p>
                            <p className="text-sm text-indigo-200 font-semibold">{getTitle("healthyCrop")}</p>
                        </div>
                        <div className="bg-white/10 rounded-xl p-4 text-center border border-white/10">
                            <p className="text-xl font-bold text-yellow-300">0.2 - 0.5</p>
                            <p className="text-sm text-indigo-200 font-semibold">{getTitle("sparseVeg")}</p>
                        </div>
                        <div className="bg-white/10 rounded-xl p-4 text-center border border-white/10">
                            <p className="text-xl font-bold text-orange-300">0.0 - 0.2</p>
                            <p className="text-sm text-indigo-200 font-semibold">{getTitle("bareSoil")}</p>
                        </div>
                        <div className="bg-white/10 rounded-xl p-4 text-center border border-white/10">
                            <p className="text-xl font-bold text-red-300">-1.0 - 0.0</p>
                            <p className="text-sm text-indigo-200 font-semibold">{getTitle("waterClouds")}</p>
                        </div>
                    </div>
                </div>

                {selectedZone && (
                    <div className="fixed inset-0 bg-black/70 z-[9999] flex items-center justify-center p-4">
                        <div className="bg-white rounded-3xl p-6 max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-2xl">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h2 className="text-2xl font-extrabold text-gray-900">{selectedZone.name}</h2>
                                    <p className="text-base text-gray-500 font-medium">{selectedZone.state}</p>
                                </div>
                                <button 
                                    onClick={() => setSelectedZone(null)}
                                    className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors border-2 border-gray-300"
                                >
                                    <X size={24} className="text-gray-700 font-bold" />
                                </button>
                            </div>
                            
                            <div className="space-y-5">
                                <div 
                                    className="rounded-2xl p-6 text-white shadow-lg"
                                    style={{ backgroundColor: getNDVIColor(selectedZone.ndviScore) }}
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-base opacity-90 font-semibold">NDVI Score</p>
                                            <p className="text-5xl font-extrabold">{selectedZone.ndviScore}%</p>
                                            <p className="text-lg font-bold mt-2">{getStatusLabel(selectedZone.ndviScore)}</p>
                                        </div>
                                        <Activity size={56} className="opacity-50" />
                                    </div>
                                    <div className="mt-5 h-5 bg-white/20 rounded-full overflow-hidden">
                                        <div 
                                            className="h-full bg-white" 
                                            style={{ width: `${selectedZone.ndviScore}%` }}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-blue-50 rounded-xl p-5 text-center border border-blue-100">
                                        <Droplets className="mx-auto text-blue-600 mb-3" size={28} />
                                        <p className="text-base text-blue-600 font-semibold">Moisture</p>
                                        <p className="text-2xl font-bold text-blue-700">{selectedZone.moisture}</p>
                                    </div>
                                    <div className="bg-orange-50 rounded-xl p-5 text-center border border-orange-100">
                                        <Thermometer className="mx-auto text-orange-600 mb-3" size={28} />
                                        <p className="text-base text-orange-600 font-semibold">Temperature</p>
                                        <p className="text-2xl font-bold text-orange-700">{selectedZone.temperature}</p>
                                    </div>
                                </div>

                                <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                                    <p className="text-base font-bold text-gray-700 mb-4">Zone Health Breakdown</p>
                                    <div className="space-y-4">
                                        <div>
                                            <div className="flex justify-between text-sm mb-2">
                                                <span className="text-green-600 font-bold">Healthy Zones</span>
                                                <span className="font-bold text-gray-700">{selectedZone.healthyZones}%</span>
                                            </div>
                                            <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                                                <div className="h-full bg-green-500" style={{ width: `${selectedZone.healthyZones}%` }} />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-sm mb-2">
                                                <span className="text-red-600 font-bold">Stress Zones</span>
                                                <span className="font-bold text-gray-700">{selectedZone.stressZones}%</span>
                                            </div>
                                            <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                                                <div className="h-full bg-red-500" style={{ width: `${selectedZone.stressZones}%` }} />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-indigo-50 rounded-xl p-5 border border-indigo-100">
                                    <p className="text-base font-bold text-indigo-800 mb-3 flex items-center gap-2">
                                        <Activity size={18} />
                                        AI Recommendation
                                    </p>
                                    <p className="text-base text-indigo-700">{selectedZone.recommendation}</p>
                                </div>

                                <button 
                                    onClick={() => setSelectedZone(null)}
                                    className="w-full py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {showHelp && (
                    <div className="fixed inset-0 bg-black/70 z-[9999] flex items-center justify-center p-4">
                        <div className="bg-white rounded-3xl p-6 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                                        <HelpCircle size={28} className="text-indigo-600" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-extrabold text-gray-900">How to Use This Page</h2>
                                        <p className="text-base text-gray-500">Satellite Crop Health Guide</p>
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
                                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-100">
                                    <h3 className="text-lg font-bold text-indigo-800 mb-3 flex items-center gap-2">
                                        <Play size={20} className="text-indigo-600" />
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
                                    <h3 className="text-lg font-bold text-blue-800 mb-3">Understanding NDVI</h3>
                                    <div className="space-y-3 text-base text-blue-700">
                                        <p><span className="font-bold">NDVI (Normalized Difference Vegetation Index)</span> measures crop health using satellite imagery.</p>
                                        <p>Values range from <span className="font-bold">-1 to +1</span>:</p>
                                        <ul className="list-disc list-inside space-y-1 ml-2">
                                            <li><span className="font-bold text-green-600">0.6 - 1.0:</span> Healthy, dense vegetation</li>
                                            <li><span className="font-bold text-yellow-600">0.2 - 0.5:</span> Sparse vegetation or croplands</li>
                                            <li><span className="font-bold text-orange-600">0.0 - 0.2:</span> Bare soil, rocks, or sand</li>
                                            <li><span className="font-bold text-red-600">-1.0 - 0.0:</span> Water bodies or clouds</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="bg-green-50 rounded-2xl p-5 border border-green-100">
                                    <h3 className="text-lg font-bold text-green-800 mb-3">How to Use the Map</h3>
                                    <div className="space-y-3 text-base text-green-700">
                                        <div className="flex items-start gap-3">
                                            <span className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</span>
                                            <p>View the interactive map showing all Indian states with color-coded crop health indicators</p>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <span className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</span>
                                            <p>Tap on any colored marker to see detailed information about that state's crop health</p>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <span className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</span>
                                            <p>View the state-wise analysis list below the map to compare all states</p>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <span className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</span>
                                            <p>Check the NDVI formula section to understand how the analysis is calculated</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-orange-50 rounded-2xl p-5 border border-orange-100">
                                    <h3 className="text-lg font-bold text-orange-800 mb-3">Understanding the Data</h3>
                                    <div className="space-y-3 text-base text-orange-700">
                                        <p><span className="font-bold">Color Indicators:</span></p>
                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-green-500 rounded-full"></div><span className="font-medium">Excellent/Healthy</span></div>
                                            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-yellow-400 rounded-full"></div><span className="font-medium">Moderate</span></div>
                                            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-orange-500 rounded-full"></div><span className="font-medium">Stress</span></div>
                                            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-red-500 rounded-full"></div><span className="font-medium">Critical</span></div>
                                        </div>
                                        <p className="mt-3"><span className="font-bold">Healthy Zones:</span> Percentage of area with good crop health</p>
                                        <p><span className="font-bold">Stress Zones:</span> Percentage of area needing attention</p>
                                    </div>
                                </div>

                                <button 
                                    onClick={() => setShowHelp(false)}
                                    className="w-full py-4 bg-indigo-600 text-white text-lg font-bold rounded-xl hover:bg-indigo-700 transition-colors"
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
