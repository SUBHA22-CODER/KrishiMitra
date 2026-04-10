import { NextRequest, NextResponse } from "next/server";

const responses: Record<string, Record<string, string>> = {
    en: {
        greeting: "Namaste! I'm your farming assistant. How can I help you today?",
        default: "I'm here to help with your farming questions. You can ask me about crop diseases, weather forecasts, government schemes, or market prices.",
        crop_disease: "For crop disease help, please use our Crop Advisor feature.",
        weather: "For accurate weather forecasts, please check the dashboard weather card.",
        schemes: "We have many government schemes for farmers. Visit the Schemes section.",
        market: "Check the Mandi Prices section for real-time market rates.",
        default_response: "That's a great question about farming! For specific advice, I recommend using our AI-powered Crop Advisor."
    },
    hi: {
        greeting: "नमस्ते! मैं आपका कृषि सहायक हूं। मैं आपकी कैसे मदद कर सकता हूं?",
        default: "मैं आपकी खेती से संबंधित प्रश्नों में मदद करने के लिए यहां हूं। आप फसल की बीमारियों, मौसम के पूर्वानुमान, सरकारी योजनाओं या बाजार के भाव के बारे में पूछ सकते हैं।",
        crop_disease: "फसल की बीमारी के लिए, कृपया हमारे फसल सलाहकार का उपयोग करें।",
        weather: "सटीक मौसम पूर्वानुमान के लिए, कृपया डैशबोर्ड मौसम कार्ड देखें।",
        schemes: "हमारे पास किसानों के लिए कई सरकारी योजनाएं हैं।",
        market: "वास्तविक समय के बाजार दरों के लिए मंडी भाव अनुभाग देखें।",
        default_response: "खेती के बारे में यह एक अच्छा सवाल है!"
    },
    or: {
        greeting: "ନମସ୍ତେ! ମୁଁ ଆପଣଙ୍କ କୃଷି ସହାୟୀ।",
        default: "ମୁଁ ଆପଣଙ୍କ କୃଷି ପ୍ରଶ୍ନରେ ସାਹਾਯਾ କରିବା ପାଇଁ ଏଠାରେ ଅଛି।",
        crop_disease: "ଫସଲ ରୋଗ ପାଇଁ, ଦୟା କରି ଫସଲ ସଲାହକ\u0b4dତା ବ୍ୟବਹ\u0b3eਰ କରନ୍ତୁ।",
        weather: "ସଠିକ ମୌସମ ପୂର୍ବାନୁମਾਨ ପାଇଁ ଡ୍ୟାସବୋਰ\u0b4dଡ ମୌସਮ କ\u0b4d\u0930\u0921 ଦେଖନ୍ତୁ।",
        schemes: "କ\u0b3f\u0938\u093e\u0928\u093e\u0930\u0940\u092e\u093e\u0930\u0940\u0938\u094d\u092a\u093e\u093e\u091aେ ଅନେକ ସ\u0930\u0915\u093e\u0930\u0940 ଯୋଜନା ଅଛି।",
        market: "ବ\u093e\u0938\u094d\u0924\u0935\u0930 ସ\u092e\u092f ବ\u091c\u093e\u0930 ଦ\u0930 ପ\u093e\u0907\u0902 ମଣ\u094d\u0921\u0940 ମ\u0942\u0932\u094d\u092f ଦେଖନ୍ତୁ।",
        default_response: "କୃଷ\u093f ବ\u093f\u0937\u0947\u0930େ ଏହା ଏକ ଚ\u0942\u0902\u0915\u0924 ପ\u094d\u0930\u0936\u094d\u0928!"
    },
    ta: {
        greeting: "வணக்கம்! நான் உங்கள் விவசாய உதவியாள்.",
        default: "உங்கள் விவசாய கேள்விகளில் உதவ நான் இங்கே இருக்கிறேன்.",
        crop_disease: "பயிர் நோய்க்கு, பயிர் ஆலோசகரைப் பயன்படுத்தவும்.",
        weather: "வானிலை முன்னறிவிப்புக்கு, டैஷ்போர்டு வானிலை கார்டைப் பார்க்கவும்.",
        schemes: "விவசாயிகளுக்கு பல அரசு திட்டங்கள் உள்ளன.",
        market: "சந்தை விலைகளுக்கு மண்டி விலைகள் பகுதியைப் பார்க்கவும்.",
        default_response: "விவசாயம் பற்றிய சுவாரசியமான கேள்வி!"
    },
    te: {
        greeting: "namaste! nenu nikhila kheti sahayudh ani.",
        default: "nenu nikhila kheti prashnalalo sahayinchukuntunna.",
        crop_disease: "paata rogam kosam, crop advisor feature ni use cheyyandi.",
        weather: "megham forecast kosam, dashboard megham card ni theerpu cheyyandi.",
        schemes: "kheti vaddaniki appudaithe unna government schemes.",
        market: "real-time market rates kosam, mandi prices section ni theerpu cheyyandi.",
        default_response: "ee kheti prashna bagunna!"
    },
    bn: {
        greeting: "নমস্কার! আমি আপনার কৃষি সহায়ক।",
        default: "আমি আপনার কৃষি প্রশ্নে সাহায্য করতে এখানে আছি।",
        crop_disease: "ফসলের রোগের জন্য, ক্রপ অ্যাডভাইজার ব্যবহার করুন।",
        weather: "আবহাওয়ার পূর্বাভাসের জন্য, ড্যাশবোর্ড আবহাওয়া কার্ডটি দেখুন।",
        schemes: "কৃষকদের জন্য অনেক সরকারি প্রকল্প আছে।",
        market: "বাজার দামের জন্য, মণ্ডি প্রাইস বিভাগটি দেখুন।",
        default_response: "চাষ সম্পর্কে এটি একটি ভালো প্রশ্ন!"
    },
    mr: {
        greeting: "नमस्कार! मी तुमचा शेती सहायक आहे.",
        default: "मी तुमच्या शेती प्रश्नांमध्ये मदत करण्यासाठी येथे आहे.",
        crop_disease: "पिकांच्या रोगांसाठी, क्रॉप अॅडव्हायझर वापर करा।",
        weather: "हवामान अंदाजासाठी, डॅशबोर्ड हवामान कार्ड पहा।",
        schemes: "शेतकऱ्यांसाठी अनेक सरकारी योजना आहेत।",
        market: "बाजार दरांसाठी, मंडी किंमत विभाग पहा।",
        default_response: "शेतीबद्दल हा एक चांगला प्रश्न आहे!"
    },
    kn: {
        greeting: "ನಮಸ್ತೇ! ನಾನು ನಿಮ್ಮ ಕೃಷಿ ಸಹಾಯಕ.",
        default: "ನಾನು ನಿಮ್ಮ ಕೃಷಿ ಪ್ರಶ್ನೆಗಳಿಗೆ ಸಹಾಯ ಮಾಡಲು ಇಲ್ಲಿದ್ದೇನೆ.",
        crop_disease: "ಬೆಳೆ ರೋಗಕ್ಕಾಗಿ, ಕ್ರಾಪ್ ಸಲಹೆಗಾರಿನ ವೈಶಿಷ್ಟ್ಯವನ್ನು ಬಳಸಿ.",
        weather: "ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಗಾಗಿ, ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಹವಾಮಾನ ಕಾರ್ಡನ್ನು ನೋಡಿ.",
        schemes: "ರೈತರಿಗಾಗಿ ಅನೇಕ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿವೆ.",
        market: "ಮಾರುಕಟ್ಟೆ ದರಗಳಿಗಾಗಿ, ಮಂಡಿ ಬೆಲೆಗಳ ವಿಭಾಗವನ್ನು ನೋಡಿ.",
        default_response: "ಕೃಷಿಯ ಬಗ್ಗೆ ಇದು ಒಂದು ಉತ್ತಮ ಪ್ರಶ್ನೆ!"
    },
    gu: {
        greeting: "નમસ્તે! હું તમારો ખેતી સહાયક છું.",
        default: "હું તમારા ખેતીના પ્રશ્નોમાં મદદ કરવા માટે અહીં છું.",
        crop_disease: "પાકના રોગ માટે, ક્રોપ એડવાઈઝર ફીચરનો ઉપયોગ કરો.",
        weather: "હવામાન આગાહી માટે, ડૅશબોર્ડ હવામાન કાર્ડ જુઓ.",
        schemes: "ખેડૂતો માટે ઘણી સરકારી યોજનાઓ છે.",
        market: "બજાર ભાવો માટે, મંડી પ્રાઈસિસ વિભાગ જુઓ.",
        default_response: "ખેતી વિશે આ એક સરસ પ્રશ્ન છે!"
    }
};

export async function POST(request: NextRequest) {
    try {
        let body;
        try {
            body = await request.json();
        } catch {
            return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
        }

        const message = body?.message || "";
        const language = body?.language || "en";

        if (!message || typeof message !== "string" || message.trim() === "") {
            return NextResponse.json({ error: "Message is required" }, { status: 400 });
        }

        const langResponses = responses[language] || responses["en"];
        const lowerMessage = message.toLowerCase();

        let responseText = langResponses.default;

        if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("namaste")) {
            responseText = langResponses.greeting;
        } else if (lowerMessage.includes("disease") || lowerMessage.includes("bug") || lowerMessage.includes("ro") || lowerMessage.includes("rog")) {
            responseText = langResponses.crop_disease;
        } else if (lowerMessage.includes("weather") || lowerMessage.includes("rain") || lowerMessage.includes("mosam") || lowerMessage.includes("mausam")) {
            responseText = langResponses.weather;
        } else if (lowerMessage.includes("scheme") || lowerMessage.includes("government") || lowerMessage.includes("yojna")) {
            responseText = langResponses.schemes;
        } else if (lowerMessage.includes("market") || lowerMessage.includes("mandi") || lowerMessage.includes("price") || lowerMessage.includes("bhav")) {
            responseText = langResponses.market;
        } else {
            responseText = langResponses.default_response;
        }

        return NextResponse.json({ 
            success: true, 
            response: responseText,
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error("Chat API Error:", error);
        return NextResponse.json(
            { success: false, response: "Sorry, something went wrong. Please try again." },
            { status: 200 }
        );
    }
}