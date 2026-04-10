import { GoogleGenerativeAI } from "@google/generative-ai";

interface MandiRequest {
    crop: string;
    location: string;
}

const INDIAN_MANDIS: Record<string, any[]> = {
    odisha: [
        { name: "Cuttack Mandi", district: "Cuttack", state: "Odisha" },
        { name: "Bhubaneswar Mandi", district: "Khordha", state: "Odisha" },
        { name: "Sambalpur Mandi", district: "Sambalpur", state: "Odisha" },
        { name: "Berhampore Mandi", district: "Ganjam", state: "Odisha" },
        { name: "Rourkela Mandi", district: "Sundargarh", state: "Odisha" },
        { name: "Balasore Mandi", district: "Balasore", state: "Odisha" },
        { name: "Puri Mandi", district: "Puri", state: "Odisha" },
        { name: "Angul Mandi", district: "Angul", state: "Odisha" },
    ],
    maharashtra: [
        { name: "Vashi Navi Mumbai", district: "Thane", state: "Maharashtra" },
        { name: "Pune Mandi", district: "Pune", state: "Maharashtra" },
        { name: "Nagpur Mandi", district: "Nagpur", state: "Maharashtra" },
        { name: "Mumbai Central", district: "Mumbai", state: "Maharashtra" },
        { name: "Aurangabad Mandi", district: "Aurangabad", state: "Maharashtra" },
        { name: "Nashik Mandi", district: "Nashik", state: "Maharashtra" },
        { name: "Solapur Mandi", district: "Solapur", state: "Maharashtra" },
        { name: "Kolhapur Mandi", district: "Kolhapur", state: "Maharashtra" },
    ],
    gujarat: [
        { name: "Ahmedabad Mandi", district: "Ahmedabad", state: "Gujarat" },
        { name: "Surat Mandi", district: "Surat", state: "Gujarat" },
        { name: "Vadodara Mandi", district: "Vadodara", state: "Gujarat" },
        { name: "Rajkot Mandi", district: "Rajkot", state: "Gujarat" },
        { name: "Gandhinagar Mandi", district: "Gandhinagar", state: "Gujarat" },
        { name: "Bhavnagar Mandi", district: "Bhavnagar", state: "Gujarat" },
        { name: "Jamnagar Mandi", district: "Jamnagar", state: "Gujarat" },
        { name: "Anand Mandi", district: "Anand", state: "Gujarat" },
    ],
    punjab: [
        { name: "Amritsar Mandi", district: "Amritsar", state: "Punjab" },
        { name: "Ludhiana Mandi", district: "Ludhiana", state: "Punjab" },
        { name: "Jalandhar Mandi", district: "Jalandhar", state: "Punjab" },
        { name: "Patiala Mandi", district: "Patiala", state: "Punjab" },
        { name: "Bathinda Mandi", district: "Bathinda", state: "Punjab" },
        { name: "Hoshiarpur Mandi", district: "Hoshiarpur", state: "Punjab" },
        { name: "Moga Mandi", district: "Moga", state: "Punjab" },
        { name: "Sangrur Mandi", district: "Sangrur", state: "Punjab" },
    ],
    haryana: [
        { name: "Karnal Mandi", district: "Karnal", state: "Haryana" },
        { name: "Hisar Mandi", district: "Hisar", state: "Haryana" },
        { name: "Rohtak Mandi", district: "Rohtak", state: "Haryana" },
        { name: "Gurgaon Mandi", district: "Gurgaon", state: "Haryana" },
        { name: "Ambala Mandi", district: "Ambala", state: "Haryana" },
        { name: "Panipat Mandi", district: "Panipat", state: "Haryana" },
        { name: "Faridabad Mandi", district: "Faridabad", state: "Haryana" },
        { name: "Sonipat Mandi", district: "Sonipat", state: "Haryana" },
    ],
    uttar_pradesh: [
        { name: "Lucknow Mandi", district: "Lucknow", state: "Uttar Pradesh" },
        { name: "Kanpur Mandi", district: "Kanpur", state: "Uttar Pradesh" },
        { name: "Varanasi Mandi", district: "Varanasi", state: "Uttar Pradesh" },
        { name: "Agra Mandi", district: "Agra", state: "Uttar Pradesh" },
        { name: "Meerut Mandi", district: "Meerut", state: "Uttar Pradesh" },
        { name: "Allahabad Mandi", district: "Allahabad", state: "Uttar Pradesh" },
        { name: "Moradabad Mandi", district: "Moradabad", state: "Uttar Pradesh" },
        { name: "Aligarh Mandi", district: "Aligarh", state: "Uttar Pradesh" },
    ],
    west_bengal: [
        { name: "Kolkata Mandi", district: "Kolkata", state: "West Bengal" },
        { name: "Howrah Mandi", district: "Howrah", state: "West Bengal" },
        { name: "Siliguri Mandi", district: "Darjeeling", state: "West Bengal" },
        { name: "Asansol Mandi", district: "Bardhaman", state: "West Bengal" },
        { name: "Malda Mandi", district: "Malda", state: "West Bengal" },
        { name: "Baharampur Mandi", district: "Murshidabad", state: "West Bengal" },
        { name: "Kharagpur Mandi", district: "Paschim Medinipur", state: "West Bengal" },
        { name: "Baharampur Mandi", district: "Nadia", state: "West Bengal" },
    ],
    tamil_nadu: [
        { name: "Chennai Mandi", district: "Chennai", state: "Tamil Nadu" },
        { name: "Coimbatore Mandi", district: "Coimbatore", state: "Tamil Nadu" },
        { name: "Madurai Mandi", district: "Madurai", state: "Tamil Nadu" },
        { name: "Tiruchirappalli Mandi", district: "Tiruchirappalli", state: "Tamil Nadu" },
        { name: "Salem Mandi", district: "Salem", state: "Tamil Nadu" },
        { name: "Thanjavur Mandi", district: "Thanjavur", state: "Tamil Nadu" },
        { name: "Tiruppur Mandi", district: "Tiruppur", state: "Tamil Nadu" },
        { name: "Erode Mandi", district: "Erode", state: "Tamil Nadu" },
    ],
    karnataka: [
        { name: "Bangalore Mandi", district: "Bangalore", state: "Karnataka" },
        { name: "Mysore Mandi", district: "Mysore", state: "Karnataka" },
        { name: "Hubli Mandi", district: "Dharwad", state: "Karnataka" },
        { name: "Mangalore Mandi", district: "Dakshina Kannada", state: "Karnataka" },
        { name: "Belgaum Mandi", district: "Belgaum", state: "Karnataka" },
        { name: "Gulbarga Mandi", district: "Kalaburagi", state: "Karnataka" },
        { name: "Bellary Mandi", district: "Bellary", state: "Karnataka" },
        { name: "Tumkur Mandi", district: "Tumkur", state: "Karnataka" },
    ],
    andhra_pradesh: [
        { name: "Visakhapatnam Mandi", district: "Visakhapatnam", state: "Andhra Pradesh" },
        { name: "Vijayawada Mandi", district: "Krishna", state: "Andhra Pradesh" },
        { name: "Guntur Mandi", district: "Guntur", state: "Andhra Pradesh" },
        { name: "Tirupati Mandi", district: "Tirupati", state: "Andhra Pradesh" },
        { name: "Nellore Mandi", district: "Nellore", state: "Andhra Pradesh" },
        { name: "Rajahmundry Mandi", district: "East Godavari", state: "Andhra Pradesh" },
        { name: "Kakinada Mandi", district: "East Godavari", state: "Andhra Pradesh" },
        { name: "Kurnool Mandi", district: "Kurnool", state: "Andhra Pradesh" },
    ],
    madhya_pradesh: [
        { name: "Bhopal Mandi", district: "Bhopal", state: "Madhya Pradesh" },
        { name: "Indore Mandi", district: "Indore", state: "Madhya Pradesh" },
        { name: "Jabalpur Mandi", district: "Jabalpur", state: "Madhya Pradesh" },
        { name: "Gwalior Mandi", district: "Gwalior", state: "Madhya Pradesh" },
        { name: "Ujjain Mandi", district: "Ujjain", state: "Madhya Pradesh" },
        { name: "Sagar Mandi", district: "Sagar", state: "Madhya Pradesh" },
        { name: "Rewa Mandi", district: "Rewa", state: "Madhya Pradesh" },
        { name: "Satna Mandi", district: "Satna", state: "Madhya Pradesh" },
    ],
    rajasthan: [
        { name: "Jaipur Mandi", district: "Jaipur", state: "Rajasthan" },
        { name: "Jodhpur Mandi", district: "Jodhpur", state: "Rajasthan" },
        { name: "Udaipur Mandi", district: "Udaipur", state: "Rajasthan" },
        { name: "Kota Mandi", district: "Kota", state: "Rajasthan" },
        { name: "Bikaner Mandi", district: "Bikaner", state: "Rajasthan" },
        { name: "Ajmer Mandi", district: "Ajmer", state: "Rajasthan" },
        { name: "Bharatpur Mandi", district: "Bharatpur", state: "Rajasthan" },
        { name: "Sri Ganganagar Mandi", district: "Sri Ganganagar", state: "Rajasthan" },
    ],
};

const CROP_PRICES: Record<string, { min: number; max: number; unit: string }> = {
    rice: { min: 1800, max: 2800, unit: "per quintal" },
    wheat: { min: 2000, max: 2800, unit: "per quintal" },
    tomato: { min: 600, max: 2500, unit: "per quintal" },
    potato: { min: 700, max: 1400, unit: "per quintal" },
    onion: { min: 800, max: 2200, unit: "per quintal" },
    maize: { min: 1500, max: 2200, unit: "per quintal" },
    soybean: { min: 3500, max: 4800, unit: "per quintal" },
    mustard: { min: 4000, max: 5500, unit: "per quintal" },
    gram: { min: 3500, max: 5000, unit: "per quintal" },
    tur: { min: 3500, max: 5500, unit: "per quintal" },
    urad: { min: 4000, max: 6000, unit: "per quintal" },
    moong: { min: 4500, max: 6500, unit: "per quintal" },
    sugarcane: { min: 250, max: 350, unit: "per quintal" },
    cotton: { min: 5500, max: 7000, unit: "per quintal" },
    groundnut: { min: 4000, max: 6000, unit: "per quintal" },
    sunflower: { min: 3500, max: 5000, unit: "per quintal" },
    cabbage: { min: 400, max: 1200, unit: "per quintal" },
    cauliflower: { min: 500, max: 1500, unit: "per quintal" },
    carrot: { min: 800, max: 1800, unit: "per quintal" },
    green_chilli: { min: 1500, max: 3500, unit: "per quintal" },
    banana: { min: 400, max: 1000, unit: "per quintal" },
    mango: { min: 1500, max: 4000, unit: "per quintal" },
    apple: { min: 2500, max: 5000, unit: "per quintal" },
};

function getLocationKey(location: string): string | null {
    const loc = location.toLowerCase();
    const states: Record<string, string[]> = {
        odisha: ["odisha", "cuttack", "bhubaneswar", "sambalpur", "puri", "berhampore", "rourkela", "balasore", "angul", "khordha", "ganjam", "sundargarh"],
        maharashtra: ["maharashtra", "mumbai", "pune", "nagpur", "nashik", "aurangabad", "kolhapur", "solapur", "thane", "latur", "nanded", "amravati"],
        gujarat: ["gujarat", "ahmedabad", "surat", "vadodara", "rajkot", "gandhinagar", "bhavnagar", "jamnagar", "anand", "navsari", "valsad"],
        punjab: ["punjab", "amritsar", "ludhiana", "jalandhar", "patiala", "bathinda", "hoshiarpur", "moga", "sangrur", "firozpur", "gurdaspur"],
        haryana: ["haryana", "karnal", "hisar", "rohtak", "gurgaon", "ambala", "panipat", "faridabad", "sonipat", "kalka", "sirsa", "jind"],
        uttar_pradesh: ["uttar pradesh", "lucknow", "kanpur", "varanasi", "agra", "meerut", "allahabad", "moradabad", "aligarh", "bareilly", "gorakhpur", "saharanpur"],
        west_bengal: ["west bengal", "kolkata", "howrah", "siliguri", "asansol", "malda", "baharampur", "kharagpur", "darjeeling", "bardhaman", "nadia", "murshidabad"],
        tamil_nadu: ["tamil nadu", "chennai", "coimbatore", "madurai", "salem", "tiruchirappalli", "tiruppur", "erode", "thanjavur", "vellore", "tirunelveli"],
        karnataka: ["karnataka", "bangalore", "mysore", "hubli", "mangalore", "belgaum", "gulbarga", "bellary", "tumkur", "dharwad", "udupi", "chitradurga"],
        andhra_pradesh: ["andhra pradesh", "visakhapatnam", "vijayawada", "guntur", "tirupati", "nellore", "rajahmundry", "kakinada", "kurnool", "anantapur", "kadapa"],
        madhya_pradesh: ["madhya pradesh", "bhopal", "indore", "jabalpur", "gwalior", "ujjain", "sagar", "rewa", "satna", "dhar", "burhanpur", "khandwa"],
        rajasthan: ["rajasthan", "jaipur", "jodhpur", "udaipur", "kota", "bikaner", "ajmer", "bharatpur", "sri ganganagar", "alwar", "jhunjhunu", "pali"],
    };

    for (const [key, keywords] of Object.entries(states)) {
        if (keywords.some(k => loc.includes(k))) {
            console.log("Matched location:", key, "for input:", location);
            return key;
        }
    }
    console.log("No match for location:", location);
    return null;
}

function generatePrice(crop: string, seed: number): { min: number; max: number; modal: number } {
    const cropData = CROP_PRICES[crop.toLowerCase()] || { min: 1000, max: 3000, unit: "per quintal" };
    const variance = (seed % 100) / 100;
    const min = Math.round(cropData.min + (cropData.min * variance * 0.3));
    const max = Math.round(cropData.max - (cropData.max * variance * 0.3));
    const modal = Math.round((min + max) / 2 + (seed % 200 - 100));
    return { min, max, modal };
}

function getTrend(seed: number): "up" | "down" | "stable" {
    if (seed % 3 === 0) return "up";
    if (seed % 3 === 1) return "down";
    return "stable";
}

function getArrival(): string {
    const days = Math.floor(Math.random() * 7) + 1;
    if (days === 1) return "Today";
    return `${days} days ago`;
}

export async function POST(req: Request) {
    try {
        const { crop, location }: MandiRequest = await req.json();

        console.log("Received request - crop:", crop, "location:", location);

        if (!crop || !location) {
            throw new Error("Crop and location are required");
        }

        const locationKey = getLocationKey(location);
        const selectedMandis = locationKey && INDIAN_MANDIS[locationKey] 
            ? INDIAN_MANDIS[locationKey] 
            : [...INDIAN_MANDIS.odisha, ...INDIAN_MANDIS.maharashtra, ...INDIAN_MANDIS.west_bengal];
        
        const mandis = selectedMandis.map((m: any, index: number) => {
            const price = generatePrice(crop, index + location.length);
            const trend = getTrend(index);
            const arrival = getArrival();
            return {
                name: m.name,
                district: m.district,
                state: m.state,
                minPrice: price.min,
                maxPrice: price.max,
                modalPrice: price.modal,
                priceUnit: CROP_PRICES[crop.toLowerCase()]?.unit || "per quintal",
                arrival,
                trend
            };
        });

        console.log("Returning mandis:", mandis.length);

        return Response.json({ 
            success: true, 
            mandis,
            location: location,
            crop: crop
        });

    } catch (err) {
        console.error("Mandi API Error:", err);
        return Response.json({
            success: false,
            error: "Failed to fetch mandi prices",
            mandis: []
        });
    }
}
