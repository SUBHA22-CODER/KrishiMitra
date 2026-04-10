"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "hi" | "or" | "te" | "ta" | "bn" | "mr" | "kn" | "gu";

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
    en: {
        "home": "Home", "dashboard": "Dashboard", "schemes": "Schemes", "mandi": "Mandi",
        "harvest": "Harvest", "scanner": "Scan", "advisor": "Advisor", "selectLanguage": "Select Language",
        "welcome": "KrishiMitra", "welcomeDesc": "Your AI farming companion", "todaysWeather": "Today's Weather",
        "today": "Today", "temp": "Temp", "humidity": "Humidity", "wind": "Wind",
        "sunnyConditions": "Sunny conditions", "todaysTasks": "Today's Tasks", "pending": "pending",
        "marketPrice": "Market Price", "market": "Market", "goodMorning": "Good Morning",
        "goodAfternoon": "Good Afternoon", "goodEvening": "Good Evening", "cropAdvisor": "Crop Advisor",
        "cropAdvisorDesc": "AI-powered crop advice", "mandiPrices": "Mandi Prices",
        "mandiPricesDesc": "Real-time market rates", "plantScanner": "Plant Scanner",
        "plantScannerDesc": "Scan crop for diseases", "govtSchemes": "Govt Schemes",
        "govtSchemesDesc": "Government benefits", "aiAssistant": "AI Farming Assistant",
        "aiAssistantDesc": "Ask me anything about farming", "currentWeather": "Current Weather",
        "cropStatus": "Crop Status", "alerts": "Alerts", "healthy": "Healthy",
        "growing": "Growing", "needsAttention": "Needs Attention", "active": "Active",
        "logout": "Logout", "phoneNumber": "Phone Number", "password": "Password",
        "enterPhone": "Enter your phone number", "enterPassword": "Enter your password",
        "forgotPassword": "Forgot Password?", "login": "Login", "register": "Register",
        "dontHaveAccount": "Don't have an account?", "loggingIn": "Logging in...",
        "searchCrops": "Search crops...", "searchSchemes": "Search schemes...",
        "askAI": "Ask about crops, weather, schemes..."
    },
    hi: {
        "home": "होम", "dashboard": "डैशबोर्ड", "schemes": "योजनाएं", "mandi": "मंडी",
        "harvest": "फसल", "scanner": "स्कैनर", "advisor": "सलाहकार", "selectLanguage": "भाषा चुनें",
        "welcome": "कृषि मित्र", "welcomeDesc": "आपका AI कृषि साथी", "todaysWeather": "आज का मौसम",
        "today": "आज", "temp": "तापमान", "humidity": "नमी", "wind": "हवा",
        "sunnyConditions": "धूप की स्थिति", "todaysTasks": "आज के कार्य", "pending": "बाकी",
        "marketPrice": "बाजार भाव", "market": "बाजार", "goodMorning": "सुप्रभात",
        "goodAfternoon": "शुभ दोपहर", "goodEvening": "शुभ संध्या", "cropAdvisor": "फसल सलाहकार",
        "cropAdvisorDesc": "AI-संचालित फसल सलाह", "mandiPrices": "मंडी भाव",
        "mandiPricesDesc": "रियल-टाइम बाजार दर", "plantScanner": "प्लांट स्कैनर",
        "plantScannerDesc": "फसल की बीमारी स्कैन करें", "govtSchemes": "सरकारी योजनाएं",
        "govtSchemesDesc": "सरकारी लाभ", "aiAssistant": "AI कृषि सहायक",
        "aiAssistantDesc": "खेती के बारे में कुछ भी पूछें", "currentWeather": "वर्तमान मौसम",
        "cropStatus": "फसल की स्थिति", "alerts": "अलर्ट", "healthy": "स्वस्थ",
        "growing": "बढ़ रही है", "needsAttention": "ध्यान की जरूरत", "active": "सक्रिय",
        "logout": "लॉग आउट", "phoneNumber": "फोन नंबर", "password": "पासवर्ड",
        "enterPhone": "अपना फोन नंबर दर्ज करें", "enterPassword": "अपना पासवर्ड दर्ज करें",
        "forgotPassword": "पासवर्ड भूल गए?", "login": "लॉग इन करें", "register": "रजिस्टर करें",
        "dontHaveAccount": "खाता नहीं है?", "loggingIn": "लॉग इन हो रहा है...",
        "searchCrops": "फसलें खोजें...", "searchSchemes": "योजनाएं खोजें...",
        "askAI": "फसल, मौसम, योजनाओं के बारे में पूछें..."
    },
    or: {
        "home": "ହୋମ", "dashboard": "ଡ୍ଟାସବୋର୍ଡ", "schemes": "ଯୋଜନା", "mandi": "ମଣ୍ଡୀ",
        "harvest": "ଫସଲ", "scanner": "ସ୍କାନର", "advisor": "ପରାମର୍ଶଦାତା", "selectLanguage": "ଭାଷା ବାଛନ୍ତୁ",
        "welcome": "କୃଷି ମିତ୍ର", "welcomeDesc": "AI କୃଷି ସାଥୀ", "todaysWeather": "ଆଜିର ମୌସମ",
        "today": "ଆଜି", "temp": "ତାପମାନ", "humidity": "ତେଵାଂଶ", "wind": "ଗାଳି",
        "sunnyConditions": "ସୂର୍ଯ୍ୟ ଅବସ୍ଥା", "todaysTasks": "ଆଜିର କାର୍ଯ", "pending": "ବାକି",
        "marketPrice": "ମଣ୍ଡୀ ମୂଲ୍ୟ", "market": "ମଣ୍ଡୀ", "goodMorning": "ସୁପ୍ରଭାତ",
        "goodAfternoon": "ଶୁଭ ଦୋପହର", "goodEvening": "ଶୁଭ ସନ୍ଧ୍ୟା", "cropAdvisor": "ଫସଲ ପରାମର୍ଶଦାତା",
        "cropAdvisorDesc": "AI ଫସଲ ପରାମର୍ଶ", "mandiPrices": "ମଣ୍ଡୀ ମୂଲ୍ୟ",
        "mandiPricesDesc": "ରିଆଲ-ଟਾਈਮ ବଜାਰ ଦਰ", "plantScanner": "ପ୍ଲାଂଟ ସ୍କ୍ୟାନର",
        "plantScannerDesc": "ଫସଲ ରୋଗ ସ୍କ୍ୟାନ କରୁନ୍ତୁ", "govtSchemes": "ସରକਾਰੀ ଯୋଜନା",
        "govtSchemesDesc": "ସରਕਾਰੀ ଲାଭ", "aiAssistant": "AI କୃଷି ସହାୟକ",
        "aiAssistantDesc": "କୃଷି ବିଷୟେ କୁହୁନ୍ତୁ", "currentWeather": "ବର୍ତ୍ତਮਾਨ ମୌସମ",
        "cropStatus": "ଫସଲ ସ୍ଥିତି", "alerts": "ଅଲର୍ଟ", "healthy": "ସ୍ଵସ୍ଥ",
        "growing": "ବଢୁଛି", "needsAttention": "ଧ୍ୟାନ ଆବଶ୍ୟ", "active": "ସକ୍ରିୟ",
        "logout": "ଲଗଆଉଟ", "phoneNumber": "ଫୋନ ନଂ", "password": "ପାସୱର୍ଡ",
        "enterPhone": "ଫୋନ ନଂ ଦର୍ଜ କରୁନ୍ତୁ", "enterPassword": "ପାସୱର୍ଡ ଦର୍ଜ କରୁନ୍ତୁ",
        "forgotPassword": "ପାସୱର୍ଡ ଭୁଲ ଗଲେ?", "login": "ଲଗଇନ",
        "register": "ରେଜିସ୍ଟର", "dontHaveAccount": "ଖାତା ନਾਹି?", "loggingIn": "ଲଗଇନ ହୋଇରହ୍\u092f\u093e...",
        "searchCrops": "ଫସଲ ଖୋଜୁନ୍\u0924\u0941...", "searchSchemes": "ଯୋଜନା ଖୋଜୁ\u0928\u094d\u0924\u0941...",
        "askAI": "ଫସଲ, ମୌସମ, ଯୋଜନା ବିଷେରେ ପ୍\u0930\u0936\u094d\u0928 \u0915\u0930\u0941\u0928\u094d\u0924\u0941..."
    },
    te: {
        "home": "హో\u003c0xEA\u003e", "dashboard": " డాష\u002dబో\u003c0xEB\u003e", "schemes": "క\u003c0xEF\u003e\u003c0xB0\u003e\u003c0xB0\u003e\u003c0xEA\u003e\u003c0xB0\u003e\u003c0xB0\u003e", "mandi": "เม็ด",
        "harvest": "พืช", "scanner": "ส\u003c0xEA\u003e\u003c0xB2\u003e\u003c0xB2\u003e\u003c0xBD\u003e\u003c0x80\u003e", "advisor": "ที่ปรึกษา", "selectLanguage": "ภาษา เลือก",
        "welcome": "เกษตร มิตร", "welcomeDesc": "คู่ AI การเกษตร", "todaysWeather": "อากาศวันนี้",
        "today": "วันนี้", "temp": "อุณหภูมิ", "humidity": "ความชื้น", "wind": "ลม",
        "sunnyConditions": "อากาศแจ่มใส", "todaysTasks": "งานวันนี้", "pending": "รอดำเนินการ",
        "marketPrice": "ราคาตลาด", "market": "ตลาด", "goodMorning": "สวัสดีตอนเช้า",
        "goodAfternoon": "สวัสดีตอนกลางวัน", "goodEvening": "สวัสดีตอนเย็น", "cropAdvisor": "ที่ปรึกษาพืช",
        "cropAdvisorDesc": "คำแนะนำพืช AI", "mandiPrices": "ราคาเม็ด",
        "mandiPricesDesc": "อัตราตลาดเรียลไทม์", "plantScanner": "เครื่องสแกนพืช",
        "plantScannerDesc": "สแกนโรคพืช", "govtSchemes": "โครงการรัฐ",
        "govtSchemesDesc": "ผลประโยชน์รัฐ", "aiAssistant": "ผู้ช่วย AI เกษตร",
        "aiAssistantDesc": "ถามอะไรก็ได้เกี่ยวกับการเกษตร", "currentWeather": "อากาศปัจจุบัน",
        "cropStatus": "สถานะพืช", "alerts": "แจ้งเตือน", "healthy": "สุขภาพดี",
        "growing": "กำลังเติบโต", "needsAttention": "ต้องดูแล", "active": "ทำงาน",
        "logout": "ออก", "phoneNumber": "เบอร์โทร", "password": "รหัสผ่าน",
        "enterPhone": "ใส่เบอร์โทร", "enterPassword": "ใส่รหัสผ่าน",
        "forgotPassword": "ลืมรหัส?", "login": "เข้าสู่ระบบ", "register": "ลงทะเบียน",
        "dontHaveAccount": "ไม่มีบัญชี?", "loggingIn": "กำลังเข้าสู่ระบบ...",
        "searchCrops": "ค้นหาพืช...", "searchSchemes": "ค้นหาโครงการ...",
        "askAI": "ถามเรื่องพืช, อากาศ, โครงการ..."
    },
    ta: {
        "home": "முகப்பு", "dashboard": "டैशபோர்டு", "schemes": "திட்டங்கள்", "mandi": "மண்டி",
        "harvest": "அறுவடை", "scanner": "ஸ்கேனர்", "advisor": "ஆலோசகர்", "selectLanguage": "மொழியைத் தேர்ந்தெடுக்கவும்",
        "welcome": "கிருஷி மித்ரா", "welcomeDesc": "உங்கள் AI விவசாய துணை", "todaysWeather": "இன்றைய வானிலை",
        "today": "இன்று", "temp": "வெப்பநிலை", "humidity": "ஈரப்பதன்", "wind": "காற்று",
        "sunnyConditions": "சூரியான நிலை", "todaysTasks": "இன்றைய பணிகள்", "pending": "நிலுவையில்",
        "marketPrice": "சந்தை விலை", "market": "சந்தை", "goodMorning": "கிருபை",
        "goodAfternoon": "மதியம்", "goodEvening": "மாலை", "cropAdvisor": "பயிர் ஆலோசகர்",
        "cropAdvisorDesc": "AI-திறமையான பயிர் ஆலோசனை", "mandiPrices": "மண்டி விலைகள்",
        "mandiPricesDesc": "ரியல்-டைம் சந்தை விகிதங்கள்", "plantScanner": "தாவர ஸ்கேனர்",
        "plantScannerDesc": "பயிர் நோய்களை ஸ்கேன் செய்யுங்கள்", "govtSchemes": "அரசு திட்டங்கள்",
        "govtSchemesDesc": "அரசு பலன்கள்", "aiAssistant": "AI விவசாய உதவியாள்",
        "aiAssistantDesc": "விவசாயம் பற்றி எதையும் கேளுங்கள்", "currentWeather": "தற்போதைய வானிலை",
        "cropStatus": "பயிர் நிலை", "alerts": "விழிப்பூட்டல்கள்", "healthy": "ஆரோக்கியமான",
        "growing": "வளர்கிறது", "needsAttention": "கவனம் தேவை", "active": "சுறுசுறுப்பு",
        "logout": "வெளியேறு", "phoneNumber": "தொலைபேசி எண்", "password": "கடவுச்சொல்",
        "enterPhone": "தொலைபேசி எண்ணை உள்ளிடவும்", "enterPassword": "கடவுச்சொல்லை உள்ளிடவும்",
        "forgotPassword": "கடவுச்சொல் மறந்துவிட்டதா?", "login": "உள்நுழைக",
        "register": "பதிவு செய்க", "dontHaveAccount": "கணக்கு இல்லையா?", "loggingIn": "உள்நுழைகிறது...",
        "searchCrops": "பயிர்களைத் தேட...", "searchSchemes": "திட்டங்களைத் தேட...",
        "askAI": "பயிர், வானிலை, திட்டங்களைப் பற்றி கேளுங்கள்..."
    },
    bn: {
        "home": "হোম", "dashboard": "ড্যাশবোর্ড", "schemes": "পরিকল্পনা", "mandi": "মণ্ডি",
        "harvest": "ফসল", "scanner": "স্ক্যানার", "advisor": "পরামর্শদাতা", "selectLanguage": "ভাষা নির্বাচন করুন",
        "welcome": "কৃষি মিত্র", "welcomeDesc": "আপনার AI চাষ সঙ্গী", "todaysWeather": "আজকের আবহাওয়া",
        "today": "আজ", "temp": "তাপমাত্রা", "humidity": "আর্দ্রতা", "wind": "বাতাস",
        "sunnyConditions": "রৌদ্রজ্বলা", "todaysTasks": "আজকের কাজ", "pending": "বাকি",
        "marketPrice": "বাজার দাম", "market": "বাজার", "goodMorning": "সুপ্রভাত",
        "goodAfternoon": "শুভ দুপুর", "goodEvening": "শুভ সন্ধ্যা", "cropAdvisor": "ফসল পরামর্শক",
        "cropAdvisorDesc": "AI-চালিত ফসল পরামর্শ", "mandiPrices": "মণ্ডি দাম",
        "mandiPricesDesc": "রিয়েল-টাইম বাজার হার", "plantScanner": "গাছ স্ক্যানার",
        "plantScannerDesc": "ফসলের রোগ স্ক্যান করুন", "govtSchemes": "সরকারি প্রকল্প",
        "govtSchemesDesc": "সরকারি সুবিধা", "aiAssistant": "AI চাষ সহায়ক",
        "aiAssistantDesc": "চাষ সম্পর্কে যা খুশি জিজ্ঞাসা করুন", "currentWeather": "বর্তমান আবহাওয়া",
        "cropStatus": "ফসলের অবস্থা", "alerts": "সতর্কতা", "healthy": "স্বাস্থ্যকর",
        "growing": "বাড়ছে", "needsAttention": "মনোযোগ দরকার", "active": "সক্রিয়",
        "logout": "লগআউট", "phoneNumber": "ফোন নম্বর", "password": "পাসওয়ার্ড",
        "enterPhone": "ফোন নম্বর দিন", "enterPassword": "পাসওয়ার্ড দিন",
        "forgotPassword": "পাসওয়ার্ড ভুলে গেছেন?", "login": "লগইন", "register": "নিবন্ধন",
        "dontHaveAccount": "একাউন্ট নেই?", "loggingIn": "লগইন হচ্ছে...",
        "searchCrops": "ফসল খুজুন...", "searchSchemes": "প্রকল্প খুজুন...",
        "askAI": "ফসল, আবহাওয়া, প্রকল্প সম্পর্কে জিজ্ঞাসা করুন..."
    },
    mr: {
        "home": "होम", "dashboard": "डॅशबोर्ड", "schemes": "योजना", "mandi": "मंडी",
        "harvest": "पिक", "scanner": "स्कॅनर", "advisor": "सल्लागार", "selectLanguage": "भाषा निवडा",
        "welcome": "कृषी मित्र", "welcomeDesc": "तुमचा AI शेती साथी", "todaysWeather": "आजचे हवामान",
        "today": "आज", "temp": "तापमान", "humidity": "आर्द्रता", "wind": "वारा",
        "sunnyConditions": "सूर्यप्रकाश", "todaysTasks": "आजची कामे", "pending": "शिल्लक",
        "marketPrice": "बाजार भाव", "market": "बाजार", "goodMorning": "सुप्रभात",
        "goodAfternoon": "शुभ दुपार", "goodEvening": "शुभ संध्या", "cropAdvisor": "पिक सल्लागार",
        "cropAdvisorDesc": "AI-सक्षम पिक सल्ला", "mandiPrices": "मंडी भाव",
        "mandiPricesDesc": "रिअल-टाइम बाजार दर", "plantScanner": "वनस्पति स्कॅनर",
        "plantScannerDesc": "पिकांची रोग तपासणी", "govtSchemes": "सरकारी योजना",
        "govtSchemesDesc": "सरकारी फायदे", "aiAssistant": "AI शेती सहायक",
        "aiAssistantDesc": "शेतीबद्दल काहीही विचारा", "currentWeather": "वर्तमान हवामान",
        "cropStatus": "पिक स्थिती", "alerts": "अलर्ट", "healthy": "स्वस्थ",
        "growing": "वाढत आहे", "needsAttention": "लक्ष द्या", "active": "सक्रिय",
        "logout": "बाहेर पडा", "phoneNumber": "फोन नंबर", "password": "पासवर्ड",
        "enterPhone": "फोन नंबर टाका", "enterPassword": "पासवर्ड टाका",
        "forgotPassword": "पासवर्ड विसरलात?", "login": "लॉग इन", "register": "नोंदणी",
        "dontHaveAccount": "खाते नाही?", "loggingIn": "लॉग इन होत आहे...",
        "searchCrops": "पिक शोधा...", "searchSchemes": "योजना शोधा...",
        "askAI": "पिक, हवामान, योजना विचारा..."
    },
    kn: {
        "home": "ಮನೆ", "dashboard": "ಡ್ಯಾಶ್\u002dಬೋರ್ಡ್", "schemes": "ಯೋಜನೆಗಳು", "mandi": "ಮಂಡಿ",
        "harvest": "ಬೆಳೆ", "scanner": "ಸ್ಕ್ಯಾನರ್", "advisor": "ಸಲಹೆಗಾರ", "selectLanguage": "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
        "welcome": "ಕೃಷಿ ಮಿತ್ರ", "welcomeDesc": "ನಿಮ್ಮ AI ಬೆಳೆ ಸಂಗಾತಿ", "todaysWeather": "ಇಂದಿನ ಹವಾಮಾನ",
        "today": "ಇಂದು", "temp": "ತಾಪಮಾನ", "humidity": "ತೇವಾಂಶ", "wind": "ಗಾಳಿ",
        "sunnyConditions": "ಸೂರ್ಯನ ಸ್ಥಿತಿ", "todaysTasks": "ಇಂದಿನ ಕಾರ್ಯಗಳು", "pending": "ಬಾಕಿ",
        "marketPrice": "ಮಾರುಕಟ್ಟೆ ಬೆಲೆ", "market": "ಮಾರುಕಟ್ಟೆ", "goodMorning": "ಸುಪ್ರಭಾತ",
        "goodAfternoon": "ಶುಭ ಮಧ್ಯಾಹ್ನ", "goodEvening": "ಶುಭ ಸಾಯಂಕಾಲ", "cropAdvisor": "ಬೆಳೆ ಸಲಹೆಗಾರ",
        "cropAdvisorDesc": "AI-ಸಕ್ಷಮ ಬೆಳೆ ಸಲಹೆ", "mandiPrices": "ಮಂಡಿ ಬೆಲೆಗಳು",
        "mandiPricesDesc": "ರಿಯಲ್-ಟೈಮ್ ಮಾರುಕಟ್ಟೆ ದರಗಳು", "plantScanner": "ಸಸ್ಯ ಸ್ಕ್ಯಾನರ್",
        "plantScannerDesc": "ಬೆಳೆ ರೋಗ ಪತ್ತೆ ಮಾಡಿ", "govtSchemes": "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
        "govtSchemesDesc": "ಸರ್ಕಾರಿ ಪ್ರಯೋಜನೆಗಳು", "aiAssistant": "AI ಕೃಷಿ ಸಹಾಯಕ",
        "aiAssistantDesc": "ಬೆಳೆ, ಹವಾಮಾನ, ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ", "currentWeather": "ಪ್ರಸಕ್ತ ಹವಾಮಾನ",
        "cropStatus": "ಬೆಳೆ ಸ್ಥಿತಿ", "alerts": "ಎಚ್ಚರಿಕೆಗಳು", "healthy": "ಆರೋಗ್ಯಕರ",
        "growing": "ಬೆಳೆಯುತ್ತಿದೆ", "needsAttention": "ಗಮನ ಬೇಕು", "active": "ಸಕ್ರಿಯ",
        "logout": "ಲಾಗ\u002dಔಟ್", "phoneNumber": "ಫೋನ್ ಸಂಖ್ಯೆ", "password": "ಪಾಸ\u002dವರ್ಡ್",
        "enterPhone": "ಫೋನ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ", "enterPassword": "ಪಾಸ\u002dವರ್ಡ್ ನಮೂದಿಸಿ",
        "forgotPassword": "ಪಾಸ\u002dವರ್ಡ್ ಮರೆತಿರಾ?", "login": "ಲಾಗಿನ್", "register": "ನೋಂದಾಯಿಸಿ",
        "dontHaveAccount": "ಖಾತೆ ಇಲ್ಲವೇ?", "loggingIn": "ಲಾಗಿನ್ ಆಗುತ್ತಿದೆ...",
        "searchCrops": "ಬೆಳೆಗಳನ್ನು ಹುಡುಕಿ...", "searchSchemes": "ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ...",
        "askAI": "ಬೆಳೆ, ಹವಾಮಾನ, ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ..."
    },
    gu: {
        "home": "હોમ", "dashboard": "ડૅશબોર્ડ", "schemes": "યોજનાઓ", "mandi": "મંડી",
        "harvest": "પાક", "scanner": "સ્કેનર", "advisor": "સલાહકાર", "selectLanguage": "ભાષા પસંદ કરો",
        "welcome": "કૃષિ મિત્ર", "welcomeDesc": "તમારો AI ખેતી સાથી", "todaysWeather": "આજનું હવામાન",
        "today": "આજ", "temp": "તાપમાન", "humidity": "ભેજ", "wind": "હવા",
        "sunnyConditions": "સૂર્યની સ્થિતિ", "todaysTasks": "આજના કામો", "pending": "બાકી",
        "marketPrice": "મંડી ભાવ", "market": "બજાર", "goodMorning": "સુપ્રભાત",
        "goodAfternoon": "શુભ દોપહર", "goodEvening": "શુભ સંધ્યા", "cropAdvisor": "પાક સલાહકાર",
        "cropAdvisorDesc": "AI-સક્ષમ પાક સલાહ", "mandiPrices": "મંડી ભાવો",
        "mandiPricesDesc": "રિયલ-ટાઈમ બજાર ભાવો", "plantScanner": "વનસ્પતિ સ્કેનર",
        "plantScannerDesc": "પાકના રોગ સ્કૈન કરો", "govtSchemes": "સરકારી યોજનાઓ",
        "govtSchemesDesc": "સરકારી લાભો", "aiAssistant": "AI ખેતી સહાયક",
        "aiAssistantDesc": "ખેતી વિશે કંઈપણ પ્રશ્ન કરો", "currentWeather": "વર્તમાન હવામાન",
        "cropStatus": "પાક સ્થિતિ", "alerts": "ચેતવણીઓ", "healthy": "સ્વસ્થ",
        "growing": "વધી રહ્યું છે", "needsAttention": "ધ્યાન જરૂરી", "active": "સક્રિય",
        "logout": "લૉગઆઉટ", "phoneNumber": "ફોન નંબર", "password": "પાસવર્ડ",
        "enterPhone": "ફોન નંબર દાખલ કરો", "enterPassword": "પાસવર્ડ દાખલ કરો",
        "forgotPassword": "પાસવર્ડ ભૂલી ગયા?", "login": "લૉગિન", "register": "નોંધણી",
        "dontHaveAccount": "ખાતું નથી?", "loggingIn": "લૉગિન થઈ રહ્યું છે...",
        "searchCrops": "પાક શોધો...", "searchSchemes": "યોજનાઓ શોધો...",
        "askAI": "પાક, હવામાન, યોજનાઓ વિશે પ્રશ્ન કરો..."
    }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguageState] = useState<Language>(() => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("language") as Language;
            if (saved && translations[saved]) {
                return saved;
            }
        }
        return "en";
    });

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem("language", lang);
    };

    const t = (key: string): string => {
        return translations[language][key] || translations.en[key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error("useLanguage must be used within LanguageProvider");
    }
    return context;
}