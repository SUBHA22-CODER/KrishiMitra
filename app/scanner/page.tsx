"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Scan, Camera, Upload, X, Leaf, AlertCircle, CheckCircle, RefreshCw, ArrowLeft, Lightbulb, Sparkles, HelpCircle, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface DiseaseResult {
    disease: string;
    severity: string;
    cureTimeline: string;
    solution: string;
    tips: string[];
}

export default function ScannerPage() {
    const router = useRouter();
    const [image, setImage] = useState<string | null>(null);
    const [diseaseResult, setDiseaseResult] = useState<DiseaseResult | null>(null);
    const [isScanning, setIsScanning] = useState(false);
    const [cameraOn, setCameraOn] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showHelp, setShowHelp] = useState(false);
    const { t, language } = useLanguage();

    const videoRef = useRef<HTMLVideoElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    const isRegional = language !== "en";

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64 = reader.result?.toString().split(",")[1];
            if (base64) {
                setImage(base64);
                setCameraOn(false);
                setDiseaseResult(null);
                scanDisease(base64);
            }
        };
        reader.readAsDataURL(file);
    };

    const startCamera = async () => {
        if (!navigator.mediaDevices) { setError("Camera not supported"); return; }
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
            if (videoRef.current) { videoRef.current.srcObject = stream; setCameraOn(true); setError(null); }
        } catch { setError("Camera access denied"); }
    };

    const stopCamera = () => {
        if (videoRef.current?.srcObject) { (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop()); }
        setCameraOn(false);
    };

    const captureImage = () => {
        if (!videoRef.current || !canvasRef.current) return;
        const canvas = canvasRef.current;
        const video = videoRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext("2d")?.drawImage(video, 0, 0);
        const base64 = canvas.toDataURL("image/jpeg").split(",")[1];
        if (base64) { setImage(base64); stopCamera(); setDiseaseResult(null); scanDisease(base64); }
    };

    const scanDisease = async (imageBase64: string) => {
        setIsScanning(true);
        setError(null);
        try {
            const res = await fetch("/api/disease", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ image: imageBase64 }),
            });
            const data = await res.json();
            if (data.success && data.result) { setDiseaseResult(data.result); }
            else { setError(data.error || "Could not identify disease"); }
        } catch { setError("Something went wrong"); }
        finally { setIsScanning(false); }
    };

    const reset = () => { setImage(null); setDiseaseResult(null); setError(null); stopCamera(); };

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-5 py-6 shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                    <button onClick={() => router.push('/dashboard')} className="p-2.5 bg-white/20 rounded-xl text-white hover:bg-white/30 transition-colors">
                        <ArrowLeft size={22} />
                    </button>
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                        <Scan className="text-white" size={24} />
                    </div>
                    <div className="flex-1">
                        <h1 className="text-xl font-bold text-white">
                            {isRegional ? "ರೋಗ ಸ್ಕ್ಯಾನರ್" : "Disease Scanner"}
                        </h1>
                        <p className="text-green-100 text-xs mt-0.5">
                            {isRegional ? "ನಿಮ್ಮ ಬೆಳೆಗಳ ರೋಗಗಳನ್ನು ಪತ್ತೆ ಮಾಡಿ" : "Detect crop diseases"}
                        </p>
                    </div>
                    <button 
                        onClick={() => setShowHelp(true)}
                        className="p-2.5 bg-white/20 rounded-xl text-white hover:bg-white/30 transition-colors"
                    >
                        <HelpCircle size={22} />
                    </button>
                </div>
            </div>

            <div className="p-4 space-y-5">
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                    {cameraOn ? (
                        <div className="relative">
                            <video ref={videoRef} autoPlay playsInline className="w-full h-80 object-cover" />
                            <canvas ref={canvasRef} className="hidden" />
                            <button onClick={captureImage} className="absolute bottom-5 left-1/2 -translate-x-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl border-4 border-green-500">
                                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                                    <Camera className="text-white" size={24} />
                                </div>
                            </button>
                            <button onClick={stopCamera} className="absolute top-4 right-4 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                                <X size={22} className="text-gray-700" />
                            </button>
                        </div>
                    ) : image ? (
                        <div className="relative">
                            <img src={`data:image/jpeg;base64,${image}`} alt="Scanned" className="w-full h-80 object-cover" />
                            {isScanning && (
                                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center">
                                    <div className="w-20 h-20 border-4 border-white/30 border-t-green-500 rounded-full animate-spin mb-4" />
                                    <p className="text-white font-semibold text-lg">Analyzing...</p>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="h-80 flex flex-col items-center justify-center p-8 bg-gradient-to-b from-gray-50 to-gray-100">
                            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-5">
                                <Leaf className="text-green-600" size={48} />
                            </div>
                            <p className="text-gray-700 text-center font-semibold text-lg mb-2">
                                {isRegional ? "ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ" : "Upload or Capture"}
                            </p>
                            <p className="text-gray-500 text-center text-sm mb-6">
                                {isRegional ? "ನಿಮ್ಮ ಬೆಳೆಯ ಚಿತ್ರವನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ" : "Take a photo or upload an image of your crop"}
                            </p>
                            <div className="flex flex-col gap-3 w-full max-w-xs">
                                <label className="flex items-center justify-center gap-3 px-6 py-4 bg-green-600 text-white rounded-2xl font-bold text-lg cursor-pointer hover:bg-green-700 transition-all shadow-lg">
                                    <Upload size={22} /> 
                                    {isRegional ? "ಚಿತ್ರವನ್ನು ಆರಿಸಿ" : "Choose Image"}
                                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                                </label>
                                <button onClick={startCamera} className="flex items-center justify-center gap-3 px-6 py-4 bg-white text-green-700 border-2 border-green-200 rounded-2xl font-bold text-lg hover:bg-green-50 transition-all shadow-md">
                                    <Camera size={22} /> 
                                    {isRegional ? "ಕ್ಯಾಮೆರಾ ತೆರೆಯಿರಿ" : "Open Camera"}
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {error && (
                    <div className="p-5 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-4">
                        <AlertCircle className="text-red-500" size={24} />
                        <div>
                            <p className="text-red-700 font-semibold">Error</p>
                            <p className="text-red-600 text-sm mt-1">{error}</p>
                        </div>
                    </div>
                )}

                {diseaseResult && (
                    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                        <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-5">
                            <div className="flex items-center gap-3">
                                <Sparkles className="text-white" size={24} />
                                <h2 className="text-xl font-bold text-white">Analysis Result</h2>
                            </div>
                        </div>
                        <div className="p-5 space-y-4">
                            <div className="bg-red-50 rounded-2xl p-4 border border-red-100">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs text-red-500 font-semibold uppercase">Detected</p>
                                        <p className="font-bold text-red-700 text-lg mt-1">{diseaseResult.disease}</p>
                                    </div>
                                    <span className={`text-sm px-3 py-1.5 rounded-full font-semibold ${
                                        diseaseResult.severity === "High" ? "bg-red-100 text-red-700" :
                                        diseaseResult.severity === "Medium" ? "bg-orange-100 text-orange-700" :
                                        "bg-green-100 text-green-700"
                                    }`}>{diseaseResult.severity}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-orange-50 rounded-2xl p-3 border border-orange-100">
                                    <p className="text-xs text-orange-600 font-semibold">Severity</p>
                                    <p className="text-sm font-bold text-orange-700">{diseaseResult.severity}</p>
                                    {/* Severity Bar Graph */}
                                    <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full rounded-full transition-all ${
                                                diseaseResult.severity === "High" ? "bg-red-500 w-[90%]" :
                                                diseaseResult.severity === "Medium" ? "bg-orange-500 w-[60%]" :
                                                "bg-green-500 w-[30%]"
                                            }`}
                                        />
                                    </div>
                                    <div className="flex justify-between mt-1 text-[10px] text-gray-400">
                                        <span>Low</span>
                                        <span>High</span>
                                    </div>
                                </div>
                                <div className="bg-blue-50 rounded-2xl p-3 border border-blue-100">
                                    <p className="text-xs text-blue-600 font-semibold">Cure Timeline</p>
                                    <p className="text-sm font-bold text-blue-700">{diseaseResult.cureTimeline}</p>
                                </div>
                            </div>

                            <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
                                <div className="flex items-center gap-2 mb-2">
                                    <Lightbulb className="text-blue-600" size={18} />
                                    <p className="font-semibold text-blue-700">Recommended Solution</p>
                                </div>
                                <p className="text-blue-800">{diseaseResult.solution}</p>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                    <CheckCircle size={18} className="text-green-500" />
                                    Prevention Tips
                                </p>
                                <ul className="space-y-2">
                                    {diseaseResult.tips.map((tip, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-600 bg-gray-50 p-3 rounded-xl">
                                            <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" /> 
                                            <span className="text-sm">{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <button onClick={reset} className="w-full flex items-center justify-center gap-3 py-4 bg-green-600 text-white rounded-2xl font-bold text-lg hover:bg-green-700 transition-all shadow-lg">
                                <RefreshCw size={20} /> 
                                {isRegional ? "ಮತ್ತೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ" : "Scan Another Crop"}
                            </button>
                        </div>
                    </div>
                )}
            </div>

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
                                    <p className="text-base text-gray-500">Crop Disease Scanner Guide</p>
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
                                <h3 className="text-lg font-bold text-blue-800 mb-3">How to Scan Your Crop</h3>
                                <div className="space-y-3 text-base text-blue-700">
                                    <div className="flex items-start gap-3">
                                        <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</span>
                                        <p>Take a clear photo of the affected leaf or plant part using your camera</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</span>
                                        <p>Or upload an existing photo from your gallery</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</span>
                                        <p>Wait for the AI to analyze the image and identify the disease</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</span>
                                        <p>View the diagnosis, treatment options, and prevention tips</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-orange-50 rounded-2xl p-5 border border-orange-100">
                                <h3 className="text-lg font-bold text-orange-800 mb-3">Tips for Best Results</h3>
                                <div className="space-y-3 text-base text-orange-700">
                                    <div className="flex items-start gap-3">
                                        <Lightbulb size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
                                        <p>Use good lighting - natural daylight works best</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Lightbulb size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
                                        <p>Keep the camera steady and focus on the affected area</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Lightbulb size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
                                        <p>Capture the whole leaf including stem for better analysis</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Lightbulb size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
                                        <p>Avoid blurry or dark images for accurate results</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-purple-50 rounded-2xl p-5 border border-purple-100">
                                <h3 className="text-lg font-bold text-purple-800 mb-3">Understanding Results</h3>
                                <div className="space-y-3 text-base text-purple-700">
                                    <p><span className="font-bold">Disease:</span> The identified plant disease or condition</p>
                                    <p><span className="font-bold">Severity:</span> How serious the condition is (Mild/Moderate/Severe)</p>
                                    <p><span className="font-bold">Solution:</span> Recommended treatment to cure the disease</p>
                                    <p><span className="font-bold">Prevention Tips:</span> Steps to prevent future occurrences</p>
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
