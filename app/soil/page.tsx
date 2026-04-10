"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Leaf, Droplets, Sun, Wind, TrendingUp, TrendingDown, AlertTriangle, Calendar, ChevronRight, Activity, Target, Clock, FlaskConical, MapPin, Thermometer, BarChart3, History, Sparkles, ArrowRight, Droplet, Flame, Recycle } from "lucide-react";
import { LineChart as RLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell } from "recharts";

interface SoilData {
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    moisture: number;
    ph: number;
    organicMatter: number;
}

interface HistoricalData {
    date: string;
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    moisture: number;
    ph: number;
    crop: string;
    fertilizer: string;
}

interface Prediction {
    day: number;
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    moisture: number;
    risk: string | null;
}

const mockHistoricalData: HistoricalData[] = [
    { date: "2025-10-01", nitrogen: 45, phosphorus: 38, potassium: 52, moisture: 42, ph: 6.2, crop: "Wheat", fertilizer: "Urea + DAP" },
    { date: "2025-11-01", nitrogen: 42, phosphorus: 35, potassium: 48, moisture: 38, ph: 6.3, crop: "Wheat", fertilizer: "Urea" },
    { date: "2025-12-01", nitrogen: 38, phosphorus: 32, potassium: 45, moisture: 35, ph: 6.4, crop: "Wheat", fertilizer: "None" },
    { date: "2026-01-01", nitrogen: 40, phosphorus: 34, potassium: 46, moisture: 36, ph: 6.3, crop: "Wheat", fertilizer: "Urea" },
    { date: "2026-02-01", nitrogen: 35, phosphorus: 30, potassium: 42, moisture: 32, ph: 6.5, crop: "Wheat", fertilizer: "None" },
    { date: "2026-03-01", nitrogen: 38, phosphorus: 32, potassium: 44, moisture: 34, ph: 6.4, crop: "Wheat", fertilizer: "Urea + DAP" },
    { date: "2026-04-01", nitrogen: 42, phosphorus: 36, potassium: 48, moisture: 40, ph: 6.3, crop: "Rice", fertilizer: "DAP" },
];

const generatePredictions = (currentData: SoilData): Prediction[] => {
    const predictions: Prediction[] = [];
    const seed = 42;
    const pseudoRandom = (i: number) => {
        const x = Math.sin(seed + i) * 10000;
        return x - Math.floor(x);
    };
    for (let i = 1; i <= 14; i++) {
        const nitrogenDrop = pseudoRandom(i) * 3 + 1;
        const moistureDrop = pseudoRandom(i + 100) * 2 + 0.5;
        predictions.push({
            day: i,
            nitrogen: Math.max(20, currentData.nitrogen - nitrogenDrop * (i / 7)),
            phosphorus: Math.max(15, currentData.phosphorus - pseudoRandom(i + 200) * 2 * (i / 10)),
            potassium: Math.max(25, currentData.potassium - pseudoRandom(i + 300) * 2 * (i / 10)),
            moisture: Math.max(20, currentData.moisture - moistureDrop * (i / 7)),
            risk: i <= 7 ? null : (currentData.nitrogen - nitrogenDrop * 2 < 30 ? "Nitrogen Depletion" : null)
        });
    }
    return predictions;
};

const calculateSoilScore = (data: SoilData): { score: number; status: string; color: string; bgGradient: string; reasons: string[]; suggestions: string[] } => {
    const nScore = Math.min(100, (data.nitrogen / 60) * 100);
    const pScore = Math.min(100, (data.phosphorus / 40) * 100);
    const kScore = Math.min(100, (data.potassium / 50) * 100);
    const mScore = Math.min(100, (data.moisture / 60) * 100);
    const phScore = data.ph >= 6.0 && data.ph <= 7.5 ? 100 : Math.max(0, 100 - Math.abs(data.ph - 6.75) * 40);
    
    const weights = { n: 0.25, p: 0.20, k: 0.20, m: 0.20, ph: 0.15 };
    const score = Math.round(
        nScore * weights.n + pScore * weights.p + kScore * weights.k + mScore * weights.m + phScore * weights.ph
    );

    const reasons: string[] = [];
    const suggestions: string[] = [];

    if (data.nitrogen < 40) {
        reasons.push("Low nitrogen affecting crop growth");
        suggestions.push("Apply Urea 50kg/acre or Vermicompost");
    }
    if (data.phosphorus < 25) {
        reasons.push("Phosphorus deficiency affecting root development");
        suggestions.push("Apply DAP 30kg/acre");
    }
    if (data.potassium < 35) {
        reasons.push("Potassium deficiency reducing disease resistance");
        suggestions.push("Apply MOP 25kg/acre");
    }
    if (data.moisture < 35) {
        reasons.push("Soil moisture below optimal levels");
        suggestions.push("Install drip irrigation or mulching");
    }
    if (data.ph < 5.5 || data.ph > 8.0) {
        reasons.push("pH outside optimal range");
        suggestions.push(data.ph < 5.5 ? "Apply lime 200kg/acre" : "Apply gypsum 500kg/acre");
    }

    let status = "Poor";
    let color = "text-red-400";
    let bgGradient = "from-red-500 to-orange-500";
    if (score >= 80) { status = "Excellent"; color = "text-emerald-400"; bgGradient = "from-emerald-500 to-teal-500"; }
    else if (score >= 50) { status = "Moderate"; color = "text-amber-400"; bgGradient = "from-amber-500 to-orange-500"; }

    return { score, status, color, bgGradient, reasons: reasons.length ? reasons : ["All parameters are within healthy range"], suggestions: suggestions.length ? suggestions : ["Continue current farming practices"] };
};

const generatePrescription = (data: SoilData, score: number) => {
    const recommendations = [];

    if (data.nitrogen < 40) {
        recommendations.push({
            fertilizer: "Urea (46% N)",
            quantity: "50 kg/acre",
            timing: "Apply in 2 split doses - 25kg at sowing, 25kg at 45 days",
            cost: "₹1,500",
            yieldImprovement: "15-20%",
            icon: Flame,
            color: "from-blue-500 to-cyan-400"
        });
    }
    if (data.phosphorus < 25) {
        recommendations.push({
            fertilizer: "DAP (18% N, 46% P)",
            quantity: "30 kg/acre",
            timing: "Apply as basal dose at sowing",
            cost: "₹1,200",
            yieldImprovement: "10-15%",
            icon: Activity,
            color: "from-purple-500 to-pink-400"
        });
    }
    if (data.potassium < 35) {
        recommendations.push({
            fertilizer: "MOP (60% K)",
            quantity: "25 kg/acre",
            timing: "Apply in 2 splits - half at sowing, half at flowering",
            cost: "₹750",
            yieldImprovement: "8-12%",
            icon: Sun,
            color: "from-orange-500 to-amber-400"
        });
    }
    if (data.organicMatter < 2) {
        recommendations.push({
            fertilizer: "Vermicompost",
            quantity: "2 tonnes/acre",
            timing: "Apply 15 days before sowing",
            cost: "₹2,000",
            yieldImprovement: "20-25%",
            icon: Recycle,
            color: "from-emerald-500 to-green-400"
        });
    }

    if (recommendations.length === 0) {
        recommendations.push({
            fertilizer: "Maintain with organic matter",
            quantity: "1 tonne/acre",
            timing: "Apply quarterly",
            cost: "₹500",
            yieldImprovement: "5%",
            icon: Leaf,
            color: "from-teal-500 to-cyan-400"
        });
    }

    return recommendations;
};

export default function SoilIntelligencePage() {
    const router = useRouter();
    const [timelineIndex, setTimelineIndex] = useState(mockHistoricalData.length - 1);
    const [selectedData, setSelectedData] = useState<SoilData>({
        nitrogen: 42,
        phosphorus: 36,
        potassium: 48,
        moisture: 40,
        ph: 6.4,
        organicMatter: 2.5
    });
    const [inputMode, setInputMode] = useState<'manual' | 'image'>('manual');
    const [manualInput, setManualInput] = useState<SoilData>(selectedData);
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [aiAnalysis, setAiAnalysis] = useState<{ soilType: string; deficiency: string; confidence: number } | null>(null);

    const analyzeImage = async (imageData: string) => {
        setIsAnalyzing(true);
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const soilTypes = ['Clay Loam', 'Sandy Loam', 'Silty Clay', 'Loamy Sand', 'Clay'];
        const deficiencies = ['Nitrogen Deficiency', 'Phosphorus Deficiency', 'Potassium Deficiency', 'Iron Deficiency', 'None'];
        const seed = 12345;
        const pseudoRandom = (i: number) => {
            const x = Math.sin(seed + i) * 10000;
            return x - Math.floor(x);
        };
        const randomN = Math.floor(pseudoRandom(1) * 30) + 25;
        const randomP = Math.floor(pseudoRandom(2) * 20) + 20;
        const randomK = Math.floor(pseudoRandom(3) * 25) + 30;
        const randomPh = parseFloat((pseudoRandom(4) * 2 + 5.5).toFixed(1));
        const randomMoisture = Math.floor(pseudoRandom(5) * 25) + 30;
        
        setAiAnalysis({
            soilType: soilTypes[Math.floor(pseudoRandom(6) * soilTypes.length)],
            deficiency: deficiencies[Math.floor(pseudoRandom(7) * deficiencies.length)],
            confidence: Math.floor(pseudoRandom(8) * 20) + 80
        });
        
        setSelectedData({
            nitrogen: randomN,
            phosphorus: randomP,
            potassium: randomK,
            moisture: randomMoisture,
            ph: randomPh,
            organicMatter: parseFloat((pseudoRandom(9) * 2 + 1.5).toFixed(1))
        });
        
        setIsAnalyzing(false);
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setUploadedImage(reader.result as string);
                analyzeImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const applyManualInput = () => {
        setSelectedData(manualInput);
    };

    const currentHistory = mockHistoricalData[timelineIndex];
    const predictions = generatePredictions(selectedData);
    const { score, status, color, bgGradient, reasons, suggestions } = calculateSoilScore(selectedData);
    const prescriptions = generatePrescription(selectedData, score);

    const circumference = 2 * Math.PI * 54;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pb-24">
            <div className="max-w-6xl mx-auto p-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-8 pt-6">
                    <div className="flex items-center gap-4">
                        <button onClick={() => router.push('/dashboard')} className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform">
                            <Leaf size={24} />
                        </button>
                        <div>
                            <h1 className="text-3xl font-extrabold text-white tracking-tight">Soil Intelligence</h1>
                            <p className="text-slate-500">AI-Powered Soil Analytics & Prediction Engine</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-full border border-slate-700">
                        <Sparkles className="text-amber-400" size={16} />
                        <span className="text-sm text-slate-300">Live Analysis</span>
                    </div>
                </div>

                {/* Input Mode Toggle */}
                <div className="flex items-center justify-center gap-4 mb-8">
                    <button
                        onClick={() => setInputMode('manual')}
                        className={`px-6 py-3 rounded-xl font-bold transition-all ${
                            inputMode === 'manual' 
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30' 
                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                        }`}
                    >
                        <span className="flex items-center gap-2">
                            <Activity size={18} />
                            Manual Input
                        </span>
                    </button>
                    <button
                        onClick={() => setInputMode('image')}
                        className={`px-6 py-3 rounded-xl font-bold transition-all ${
                            inputMode === 'image' 
                            ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/30' 
                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                        }`}
                    >
                        <span className="flex items-center gap-2">
                            <FlaskConical size={18} />
                            Image Input
                        </span>
                    </button>
                </div>

                {/* Manual Input Form */}
                {inputMode === 'manual' && (
                    <div className="bg-gradient-to-br from-slate-800 via-slate-800 to-slate-900 rounded-3xl p-6 border border-slate-700/50 shadow-2xl shadow-black/20 mb-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                                <Activity className="text-white" size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white">Enter Soil Parameters</h3>
                                <p className="text-slate-400 text-sm">Manually input your soil test results</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm text-slate-400 font-medium">Nitrogen (N)</label>
                                <input
                                    type="number"
                                    value={manualInput.nitrogen}
                                    onChange={(e) => setManualInput({ ...manualInput, nitrogen: parseFloat(e.target.value) || 0 })}
                                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl text-white font-bold focus:border-blue-500 focus:outline-none"
                                    placeholder="kg/ha"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-slate-400 font-medium">Phosphorus (P)</label>
                                <input
                                    type="number"
                                    value={manualInput.phosphorus}
                                    onChange={(e) => setManualInput({ ...manualInput, phosphorus: parseFloat(e.target.value) || 0 })}
                                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl text-white font-bold focus:border-purple-500 focus:outline-none"
                                    placeholder="kg/ha"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-slate-400 font-medium">Potassium (K)</label>
                                <input
                                    type="number"
                                    value={manualInput.potassium}
                                    onChange={(e) => setManualInput({ ...manualInput, potassium: parseFloat(e.target.value) || 0 })}
                                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl text-white font-bold focus:border-orange-500 focus:outline-none"
                                    placeholder="kg/ha"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-slate-400 font-medium">pH Level</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    value={manualInput.ph}
                                    onChange={(e) => setManualInput({ ...manualInput, ph: parseFloat(e.target.value) || 0 })}
                                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl text-white font-bold focus:border-emerald-500 focus:outline-none"
                                    placeholder="pH"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-slate-400 font-medium">Moisture</label>
                                <input
                                    type="number"
                                    value={manualInput.moisture}
                                    onChange={(e) => setManualInput({ ...manualInput, moisture: parseFloat(e.target.value) || 0 })}
                                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl text-white font-bold focus:border-cyan-500 focus:outline-none"
                                    placeholder="%"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-slate-400 font-medium">Organic Matter</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    value={manualInput.organicMatter}
                                    onChange={(e) => setManualInput({ ...manualInput, organicMatter: parseFloat(e.target.value) || 0 })}
                                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl text-white font-bold focus:border-amber-500 focus:outline-none"
                                    placeholder="%"
                                />
                            </div>
                        </div>
                        <button
                            onClick={applyManualInput}
                            className="mt-6 w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg shadow-emerald-500/20"
                        >
                            Apply Analysis
                        </button>
                    </div>
                )}

                {/* Image Input Mode */}
                {inputMode === 'image' && (
                    <div className="bg-gradient-to-br from-slate-800 via-slate-800 to-slate-900 rounded-3xl p-6 border border-slate-700/50 shadow-2xl shadow-black/20 mb-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center">
                                <FlaskConical className="text-white" size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white">AI Image Analysis</h3>
                                <p className="text-slate-400 text-sm">Upload soil or crop image for AI analysis</p>
                            </div>
                        </div>
                        
                        <div className="border-2 border-dashed border-slate-600 rounded-2xl p-8 text-center hover:border-purple-500 transition-colors">
                            {uploadedImage ? (
                                <div className="relative">
                                    <img src={uploadedImage} alt="Uploaded" className="max-h-64 mx-auto rounded-xl" />
                                    <button
                                        onClick={() => { setUploadedImage(null); setAiAnalysis(null); }}
                                        className="absolute top-2 right-2 w-8 h-8 bg-red-500 rounded-full text-white flex items-center justify-center hover:bg-red-600"
                                    >
                                        ×
                                    </button>
                                </div>
                            ) : (
                                <label className="cursor-pointer">
                                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                                    <div className="flex flex-col items-center gap-4">
                                        <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center">
                                            <FlaskConical size={40} className="text-purple-400" />
                                        </div>
                                        <div>
                                            <p className="text-white font-bold text-lg">Drop soil or crop image here</p>
                                            <p className="text-slate-400 text-sm">or click to browse</p>
                                        </div>
                                    </div>
                                </label>
                            )}
                        </div>

                        {isAnalyzing && (
                            <div className="mt-6 flex items-center justify-center gap-3">
                                <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                                <span className="text-purple-400 font-bold">AI is analyzing your image...</span>
                            </div>
                        )}

                        {aiAnalysis && !isAnalyzing && (
                            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700">
                                    <p className="text-slate-400 text-sm mb-1">Soil Type</p>
                                    <p className="text-white font-bold text-lg">{aiAnalysis.soilType}</p>
                                </div>
                                <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700">
                                    <p className="text-slate-400 text-sm mb-1">Deficiency</p>
                                    <p className="text-white font-bold text-lg">{aiAnalysis.deficiency}</p>
                                </div>
                                <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-700">
                                    <p className="text-slate-400 text-sm mb-1">Confidence</p>
                                    <p className="text-emerald-400 font-bold text-lg">{aiAnalysis.confidence}%</p>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Soil Score */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Soil Health Score */}
                        <div className="relative overflow-hidden bg-gradient-to-br from-slate-800 via-slate-800 to-slate-900 rounded-3xl p-6 border border-slate-700/50 shadow-2xl shadow-black/20">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-full blur-3xl"></div>
                            
                            <div className="flex items-center gap-3 mb-6 relative z-10">
                                <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
                                    <Target className="text-white" size={26} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-white">Soil Health Score</h2>
                                    <p className="text-slate-400 text-sm">Comprehensive analysis based on 5 parameters</p>
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row items-center gap-8 mb-8 relative z-10">
                                {/* Animated Circle Score */}
                                <div className="relative">
                                    <svg className="w-44 h-44 transform -rotate-90" viewBox="0 0 120 120">
                                        <defs>
                                            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                <stop offset="0%" stopColor={score >= 80 ? "#10b981" : score >= 50 ? "#f59e0b" : "#ef4444"} />
                                                <stop offset="100%" stopColor={score >= 80 ? "#14b8a6" : score >= 50 ? "#f97316" : "#f87171"} />
                                            </linearGradient>
                                        </defs>
                                        <circle cx="60" cy="60" r="54" stroke="#1e293b" strokeWidth="10" fill="none" />
                                        <circle 
                                            cx="60" cy="60" r="54" 
                                            stroke="url(#scoreGradient)"
                                            strokeWidth="10" 
                                            fill="none"
                                            strokeLinecap="round"
                                            strokeDasharray={circumference}
                                            strokeDashoffset={strokeDashoffset}
                                            className="transition-all duration-1000 ease-out"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-5xl font-black text-white">{score}</span>
                                        <span className="text-xs text-slate-500 uppercase tracking-wider">Score</span>
                                    </div>
                                </div>
                                
                                <div className="flex-1">
                                    <div className={`text-3xl font-bold ${color} mb-4 flex items-center gap-2`}>
                                        <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${bgGradient}`}></span>
                                        {status}
                                    </div>
                                    <div className="space-y-3">
                                        {reasons.map((reason, i) => (
                                            <div key={i} className="flex items-start gap-3 text-sm text-slate-300 bg-slate-800/50 p-3 rounded-xl">
                                                <AlertTriangle size={16} className="text-amber-500 mt-0.5 flex-shrink-0" />
                                                {reason}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* NPK Values - Enhanced Cards with Mini Charts */}
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                {[
                                    { label: "Nitrogen", value: selectedData.nitrogen, unit: "kg/ha", color: "from-blue-500 to-cyan-400", icon: Activity, data: mockHistoricalData.map(d => d.nitrogen), stroke: "#3b82f6" },
                                    { label: "Phosphorus", value: selectedData.phosphorus, unit: "kg/ha", color: "from-purple-500 to-pink-400", icon: Sparkles, data: mockHistoricalData.map(d => d.phosphorus), stroke: "#a855f7" },
                                    { label: "Potassium", value: selectedData.potassium, unit: "kg/ha", color: "from-orange-500 to-amber-400", icon: Sun, data: mockHistoricalData.map(d => d.potassium), stroke: "#f97316" },
                                    { label: "Moisture", value: selectedData.moisture, unit: "%", color: "from-cyan-500 to-blue-400", icon: Droplet, data: mockHistoricalData.map(d => d.moisture), stroke: "#06b6d4" },
                                    { label: "pH Level", value: selectedData.ph, unit: "", color: "from-emerald-500 to-teal-400", icon: Target, data: mockHistoricalData.map(d => d.ph), stroke: "#10b981" }
                                ].map((item, i) => (
                                    <div key={i} className="relative group bg-slate-800/30 rounded-2xl p-4 border border-slate-700/50 hover:border-slate-600 hover:bg-slate-800/50 transition-all">
                                        <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`}></div>
                                        <div className="relative">
                                            <div className="flex items-center gap-2 mb-2">
                                                <item.icon size={14} className="text-slate-500" />
                                                <p className="text-xs text-slate-500 uppercase tracking-wider">{item.label}</p>
                                            </div>
                                            <p className="text-2xl font-bold text-white">
                                                {item.value}
                                                <span className="text-xs text-slate-500 ml-1">{item.unit}</span>
                                            </p>
                                            <div className="mt-2 h-8">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <RLineChart data={item.data.map((v: number) => ({ value: v }))}>
                                                        <Line type="monotone" dataKey="value" stroke={item.stroke} strokeWidth={2} dot={false} animationDuration={1000} />
                                                    </RLineChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Soil Memory Timeline */}
                        <div className="bg-gradient-to-br from-slate-800 via-slate-800 to-slate-900 rounded-3xl p-6 border border-slate-700/50 shadow-2xl shadow-black/20 min-h-[600px]">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-3xl"></div>
                            
                            <div className="flex items-center gap-3 mb-6 relative z-10">
                                <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                                    <History className="text-white" size={26} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-white">Soil Memory Timeline</h2>
                                    <p className="text-slate-400 text-sm">Historical nutrient data with crop records</p>
                                </div>
                            </div>

                            {/* Enhanced Timeline Slider */}
                            <div className="mb-8 relative z-10">
                                <div className="relative">
                                    <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-300" style={{ width: `${((timelineIndex + 1) / mockHistoricalData.length) * 100}%` }}></div>
                                    </div>
                                    <input 
                                        type="range" 
                                        min="0" 
                                        max={mockHistoricalData.length - 1} 
                                        value={timelineIndex}
                                        onChange={(e) => setTimelineIndex(parseInt(e.target.value))}
                                        className="absolute inset-0 w-full h-3 opacity-0 cursor-pointer"
                                    />
                                </div>
                                <div className="flex justify-between mt-3 text-sm text-slate-500">
                                    <span className="flex items-center gap-1"><Calendar size={12} /> Oct 2025</span>
                                    <span className="flex items-center gap-1"><Calendar size={12} /> Apr 2026</span>
                                </div>
                            </div>

                            {/* Selected Date Data */}
                            <div className="relative z-10 bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 mb-6">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center">
                                            <Calendar size={20} className="text-amber-400" />
                                        </div>
                                        <div>
                                            <span className="text-white font-bold text-lg">{currentHistory.date}</span>
                                            <span className="text-slate-500 text-sm ml-2">Last Updated</span>
                                        </div>
                                    </div>
                                    <span className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20">
                                        {currentHistory.crop}
                                    </span>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                    {[
                                        { label: "Nitrogen", value: currentHistory.nitrogen, max: 60, color: "from-blue-500 to-cyan-400" },
                                        { label: "Phosphorus", value: currentHistory.phosphorus, max: 40, color: "from-purple-500 to-pink-400" },
                                        { label: "Potassium", value: currentHistory.potassium, max: 50, color: "from-orange-500 to-amber-400" },
                                        { label: "Moisture", value: currentHistory.moisture, max: 60, color: "from-cyan-500 to-blue-400" }
                                    ].map((item, i) => (
                                        <div key={i}>
                                            <div className="flex justify-between text-sm mb-2">
                                                <span className="text-slate-400">{item.label}</span>
                                                <span className="text-white font-bold">{item.value}</span>
                                            </div>
                                            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                                <div className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-500`} style={{ width: `${(item.value / item.max) * 100}%` }}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 pt-4 border-t border-slate-700 flex items-center gap-3">
                                    <FlaskConical size={16} className="text-slate-500" />
                                    <span className="text-slate-400">Fertilizer Applied:</span>
                                    <span className="text-white font-bold bg-slate-700/50 px-3 py-1 rounded-lg">{currentHistory.fertilizer}</span>
                                </div>
                            </div>

                            {/* Trend Mini Chart - Animated */}
                            <div className="relative z-10 bg-slate-800/30 rounded-2xl p-5 border border-slate-700/50">
                                <div className="flex items-center justify-between mb-4">
                                    <p className="text-slate-300 font-medium flex items-center gap-2">
                                        <TrendingDown size={16} className="text-blue-400" />
                                        Nitrogen Depletion Trend
                                    </p>
                                    <span className="text-xs text-slate-500">Last 7 months</span>
                                </div>
                                <ResponsiveContainer width="100%" height={100}>
                                    <AreaChart data={mockHistoricalData}>
                                        <defs>
                                            <linearGradient id="colorNitrogen" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <Tooltip 
                                            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                            itemStyle={{ color: '#fff' }}
                                        />
                                        <Area 
                                            type="monotone" 
                                            dataKey="nitrogen" 
                                            stroke="#3b82f6" 
                                            strokeWidth={2}
                                            fillOpacity={1} 
                                            fill="url(#colorNitrogen)" 
                                            animationDuration={1500}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                            
                            {/* Phosphorus Trend */}
                            <div className="relative z-10 bg-slate-800/30 rounded-2xl p-5 border border-slate-700/50 mt-4">
                                <div className="flex items-center justify-between mb-4">
                                    <p className="text-slate-300 font-medium flex items-center gap-2">
                                        <Activity size={16} className="text-purple-400" />
                                        Phosphorus Levels
                                    </p>
                                    <span className="text-xs text-slate-500">Last 7 months</span>
                                </div>
                                <ResponsiveContainer width="100%" height={100}>
                                    <RLineChart data={mockHistoricalData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <Tooltip 
                                            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                        />
                                        <Line 
                                            type="monotone" 
                                            dataKey="phosphorus" 
                                            stroke="#a855f7" 
                                            strokeWidth={2}
                                            dot={{ fill: '#a855f7', strokeWidth: 2 }}
                                            animationDuration={1500}
                                        />
                                    </RLineChart>
                                </ResponsiveContainer>
                            </div>
                            
                            {/* Potassium Trend */}
                            <div className="relative z-10 bg-slate-800/30 rounded-2xl p-5 border border-slate-700/50 mt-4">
                                <div className="flex items-center justify-between mb-4">
                                    <p className="text-slate-300 font-medium flex items-center gap-2">
                                        <Sun size={16} className="text-orange-400" />
                                        Potassium Levels
                                    </p>
                                    <span className="text-xs text-slate-500">Last 7 months</span>
                                </div>
                                <ResponsiveContainer width="100%" height={100}>
                                    <BarChart data={mockHistoricalData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <Tooltip 
                                            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                        />
                                        <Bar dataKey="potassium" fill="#f97316" radius={[4, 4, 0, 0]} animationDuration={1500} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-1 space-y-6 flex flex-col">
                        {/* AI Prescription */}
                        <div className="bg-gradient-to-br from-slate-800 via-slate-800 to-slate-900 rounded-3xl p-6 border border-slate-700/50 shadow-2xl shadow-black/20 flex-shrink-0">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-3xl"></div>
                            
                            <div className="flex items-center gap-3 mb-6 relative z-10">
                                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                                    <FlaskConical className="text-white" size={26} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-white">AI Prescription</h2>
                                    <p className="text-slate-400 text-sm">Fertilizer recommendations</p>
                                </div>
                            </div>

                            <div className="space-y-4 relative z-10">
                                {prescriptions.map((rec, i) => (
                                    <div key={i} className="group bg-slate-800/50 rounded-2xl p-5 border border-slate-700/30 hover:border-slate-600 hover:bg-slate-800/70 transition-all">
                                        <div className="flex items-start gap-4 mb-4">
                                            <div className={`w-12 h-12 bg-gradient-to-br ${rec.color} rounded-xl flex items-center justify-center shadow-lg`}>
                                                <rec.icon className="text-white" size={22} />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-white font-bold text-lg">{rec.fertilizer}</h3>
                                                <p className="text-slate-400 text-sm">{rec.quantity}</p>
                                            </div>
                                        </div>
                                        <div className="space-y-3 text-sm">
                                            <div className="flex items-center gap-3 text-slate-300 bg-slate-900/50 p-3 rounded-xl">
                                                <Clock size={14} className="text-slate-500" />
                                                {rec.timing}
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2 text-amber-400">
                                                    <span className="font-bold text-lg">{rec.cost}</span>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-emerald-400 font-bold text-lg">{rec.yieldImprovement}</p>
                                                    <p className="text-slate-500 text-xs">Yield Boost</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Future Predictor - Extended Height */}
                        <div className="bg-gradient-to-br from-slate-800 via-slate-800 to-slate-900 rounded-3xl p-6 border border-slate-700/50 shadow-2xl shadow-black/20 flex-1">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full blur-3xl"></div>
                            
                            <div className="flex items-center gap-3 mb-6 relative z-10">
                                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/30">
                                    <BarChart3 className="text-white" size={26} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-white">14-Day Forecast</h2>
                                    <p className="text-slate-400 text-sm">Risk predictions</p>
                                </div>
                            </div>

                            <div className="space-y-3 relative z-10 mb-6">
                                {predictions.filter((_, i) => i % 3 === 0 || i === predictions.length - 1).map((pred) => (
                                    <div key={pred.day} className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-xl border border-slate-700/30">
                                        <span className="text-sm text-slate-400 w-12">Day {pred.day}</span>
                                        <div className="flex-1 grid grid-cols-3 gap-2">
                                            <div className="bg-blue-500/10 rounded-lg p-2 text-center">
                                                <p className="text-xs text-blue-400">N</p>
                                                <p className="text-sm font-bold text-white">{Math.round(pred.nitrogen)}</p>
                                            </div>
                                            <div className="bg-purple-500/10 rounded-lg p-2 text-center">
                                                <p className="text-xs text-purple-400">P</p>
                                                <p className="text-sm font-bold text-white">{Math.round(pred.phosphorus)}</p>
                                            </div>
                                            <div className="bg-cyan-500/10 rounded-lg p-2 text-center">
                                                <p className="text-xs text-cyan-400">Moist</p>
                                                <p className="text-sm font-bold text-white">{Math.round(pred.moisture)}%</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Risk Alerts */}
                            <div className="bg-slate-800/30 rounded-2xl p-5 border border-slate-700/30">
                                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                    <AlertTriangle className="text-amber-400" size={18} />
                                    Risk Alerts
                                </h3>
                                <div className="space-y-3">
                                    {predictions.some(p => p.nitrogen < 30) && (
                                        <div className="flex items-start gap-3 p-3 bg-red-500/10 rounded-xl border border-red-500/20">
                                            <TrendingDown className="text-red-400 mt-0.5" size={18} />
                                            <div>
                                                <p className="text-white font-medium text-sm">Nitrogen Depletion</p>
                                                <p className="text-slate-400 text-xs">Apply urea within 10 days</p>
                                            </div>
                                        </div>
                                    )}
                                    {predictions.some(p => p.moisture < 25) && (
                                        <div className="flex items-start gap-3 p-3 bg-amber-500/10 rounded-xl border border-amber-500/20">
                                            <Droplets className="text-amber-400 mt-0.5" size={18} />
                                            <div>
                                                <p className="text-white font-medium text-sm">Moisture Warning</p>
                                                <p className="text-slate-400 text-xs">Plan irrigation soon</p>
                                            </div>
                                        </div>
                                    )}
                                    {predictions.filter(p => p.risk).length === 0 && (
                                        <div className="flex items-start gap-3 p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                                            <TrendingUp className="text-emerald-400 mt-0.5" size={18} />
                                            <div>
                                                <p className="text-white font-medium text-sm">All Clear</p>
                                                <p className="text-slate-400 text-xs">Stable for 14 days</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}