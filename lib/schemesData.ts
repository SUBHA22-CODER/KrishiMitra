export interface Scheme {
    id: string;
    name: string;
    shortName: string;
    description: string;
    benefits: string[];
    eligibility: string[];
    amount: string;
    applyLink: string;
    category: "financial" | "insurance" | "credit" | "infrastructure" | "market";
    icon: string;
    states?: string[];
    isStateScheme?: boolean;
}

export const schemesData: Scheme[] = [
    {
        id: "pm-kisan",
        name: "Pradhan Mantri Kisan Samman Nidhi",
        shortName: "PM-KISAN",
        description: "Direct income support to farmer families providing ₹6,000 per year in three equal installments.",
        benefits: [
            "₹6,000 per year direct benefit",
            "Three installments of ₹2,000 each",
            "Direct bank transfer"
        ],
        eligibility: [
            "All landholding farmer families",
            "Family with institutional land holders not eligible",
            "Income tax payers excluded"
        ],
        amount: "₹6,000/year",
        applyLink: "https://pmkisan.gov.in",
        category: "financial",
        icon: "💰",
        states: ["all"]
    },
    {
        id: "pmfby",
        name: "Pradhan Mantri Fasal Bima Yojana",
        shortName: "PMFBY",
        description: "Crop insurance scheme providing financial support to farmers suffering crop loss due to natural calamities.",
        benefits: [
            "Low premium: 2% for Kharif, 1.5% for Rabi",
            "Full sum insured for crop loss",
            "Coverage for prevented sowing & post-harvest losses"
        ],
        eligibility: [
            "All farmers including sharecroppers",
            "Both loanee and non-loanee farmers",
            "Voluntary for all farmers"
        ],
        amount: "Full Sum Insured",
        applyLink: "https://pmfby.gov.in",
        category: "insurance",
        icon: "🛡️",
        states: ["all"]
    },
    {
        id: "kcc",
        name: "Kisan Credit Card",
        shortName: "KCC",
        description: "Credit scheme providing farmers with timely access to credit for agricultural needs at concessional interest rates.",
        benefits: [
            "Credit limit up to ₹3 lakh",
            "Interest subidy @ 4% for timely repayment",
            "Flexible repayment options"
        ],
        eligibility: [
            "All farmers - individual/joint borrowers",
            "Tenant farmers, oral lessees",
            "SHGs or Joint Liability Groups"
        ],
        amount: "Up to ₹3 lakh",
        applyLink: "https://bankofbaroda.com/kisan-credit-card",
        category: "credit",
        icon: "💳",
        states: ["all"]
    },
    {
        id: "pmksy",
        name: "Pradhan Mantri Krishi Sinchayee Yojana",
        shortName: "PMKSY",
        description: "Scheme for achieving irrigation access to every farm, promoting water conservation and efficient water use.",
        benefits: [
            "Subsidy for drip & sprinkler irrigation",
            "Per hectare investment support",
            "Focus on water conservation"
        ],
        eligibility: [
            "All farmers who want to install irrigation systems",
            "Small & marginal farmers get higher subsidy",
            "Per drops more crops (PKMCY) component"
        ],
        amount: "₹50,000-1,00,000/ha",
        applyLink: "https://pmksy.gov.in",
        category: "infrastructure",
        icon: "💧"
    },
    {
        id: "e-nam",
        name: "National Agriculture Market",
        shortName: "e-NAM",
        description: "Electronic trading portal connecting agricultural markets across India for better price discovery.",
        benefits: [
            "Pan-India electronic trading",
            "Transparent price discovery",
            "Single license for all mandis"
        ],
        eligibility: [
            "All farmers can register",
            "Traders, commission agents",
            "Buyers & sellers across India"
        ],
        amount: "Platform Access - Free",
        applyLink: "https://enam.gov.in",
        category: "market",
        icon: "🌐"
    },
    {
        id: "kisan-call-center",
        name: "Kisan Call Center",
        shortName: "KCC",
        description: "Helpline service providing agriculture advisory to farmers in their local language.",
        benefits: [
            "Toll-free helpline 1800-XXX-XXXX",
            "Expert agriculture advice",
            "Local language support"
        ],
        eligibility: [
            "Any farmer seeking guidance",
            "Agriculture-related queries",
            "Scheme information requests"
        ],
        amount: "Free Service",
        applyLink: "https://agrimarket.gov.in",
        category: "financial",
        icon: "📞"
    },
    {
        id: "soil-health-card",
        name: "Soil Health Card",
        shortName: "SHC",
        description: "Card providing soil test-based recommendations for fertilizer use to maintain soil health.",
        benefits: [
            "Free soil testing",
            "Fertilizer recommendations",
            "Nutrient status reports"
        ],
        eligibility: [
            "All farmers",
            "Both individual & joint farmers",
            "Landowners and tenants"
        ],
        amount: "Free Testing",
        applyLink: "https://soilhealth.dac.gov.in",
        category: "infrastructure",
        icon: "🧪"
    },
    {
        id: "fpo",
        name: "Farmer Producer Organization",
        shortName: "FPO",
        description: "Support for forming and promoting Farmer Producer Companies for collective farming and marketing.",
        benefits: [
            "Collective marketing support",
            "Subsidy for input procurement",
            "Market linkage assistance"
        ],
        eligibility: [
            "Group of farmers (10+)",
            "Register as FPO/FPC",
            "Small & marginal farmers preferred"
        ],
        amount: "Variable based on FPO",
        applyLink: "https://sfacindia.com",
        category: "market",
        icon: "👥"
    }
];

export const stateSchemesData: Scheme[] = [
    {
        id: "odisha-kgp",
        name: "Odisha KALIA Grant Portal",
        shortName: "KALIA",
        description: "Financial assistance scheme for small and marginal farmers in Odisha.",
        benefits: [
            "₹10,000 per year for cultivators",
            "₹5,000 for landless agricultural laborers",
            "Direct benefit transfer"
        ],
        eligibility: [
            "Small & marginal farmers in Odisha",
            "Landless agricultural laborers",
            "Odisha residents only"
        ],
        amount: "₹10,000/year",
        applyLink: "https://kalia.odisha.gov.in",
        category: "financial",
        icon: "🟠",
        states: ["odisha"],
        isStateScheme: true
    },
    {
        id: "odisha-farm-mechanisation",
        name: "Odisha Farm Mechanisation Subsidy",
        shortName: "Farm Mechanisation",
        description: "Subsidy on agricultural machinery for farmers in Odisha.",
        benefits: [
            "50-80% subsidy on farm equipment",
            "Tractor, harvester, power tiller support",
            "Custom hiring centres"
        ],
        eligibility: [
            "Odisha farmers",
            "Small & marginal farmers get higher subsidy",
            "FPOs and cooperatives"
        ],
        amount: "50-80% subsidy",
        applyLink: "https://dafeodisha.nic.in",
        category: "infrastructure",
        icon: "🚜",
        states: ["odisha"],
        isStateScheme: true
    },
    {
        id: "maharashtra-shivaji",
        name: "Maharashtra Shivaji Maharaj Shetkari Sanman Yojana",
        shortName: "Shivaji Sanman",
        description: "Direct income support scheme for Maharashtra farmers.",
        benefits: [
            "₹6,000 per year (central + state)",
            "Additional ₹3,000 from state",
            "Direct bank transfer"
        ],
        eligibility: [
            "Maharashtra farmers",
            "Landholding farmers",
            "Aadhaar linked bank account"
        ],
        amount: "₹9,000/year",
        applyLink: "https://maharashtra.gov.in",
        category: "financial",
        icon: "🔴",
        states: ["maharashtra"],
        isStateScheme: true
    },
    {
        id: "maharashtra-agri-input",
        name: "Maharashtra Agricultural Input Subsidy",
        shortName: "Agri Input Subsidy",
        description: "Subsidy on seeds, fertilizers, and pesticides for Maharashtra farmers.",
        benefits: [
            "Subsidy on seeds and fertilizers",
            "Fertilizer distribution at concessional rates",
            "Pesticide subsidies"
        ],
        eligibility: [
            "Maharashtra farmers",
            "Affected by natural calamities",
            "All farmer categories"
        ],
        amount: "Variable subsidy",
        applyLink: "https://agri.maharashtra.gov.in",
        category: "financial",
        icon: "🌾",
        states: ["maharashtra"],
        isStateScheme: true
    },
    {
        id: "up-kisan",
        name: "Uttar Pradesh Kisan Kalyan Mission",
        shortName: "UP Kisan Kalyan",
        description: "Comprehensive welfare scheme for Uttar Pradesh farmers.",
        benefits: [
            "Financial assistance to farmers",
            "Crop insurance coverage",
            "Free agricultural advisory"
        ],
        eligibility: [
            "UP farmers",
            "Landholding farmers",
            "Small & marginal farmers priority"
        ],
        amount: "₹6,000/year + benefits",
        applyLink: "https://upagriculture.nic.in",
        category: "financial",
        icon: "🟢",
        states: ["uttar pradesh"],
        isStateScheme: true
    },
    {
        id: "up-bhu-hai",
        name: "Uttar Pradesh Bhu-Hai Scheme",
        shortName: "Bhu-Hai",
        description: "Land title digitization and database for UP farmers.",
        benefits: [
            "Digital land records",
            "Land ownership verification",
            "Easy loan access"
        ],
        eligibility: [
            "UP landowners",
            "Farmers with verified land",
            "All UP residents"
        ],
        amount: "Free Service",
        applyLink: "https://bhuhai.up.nic.in",
        category: "infrastructure",
        icon: "📋",
        states: ["uttar pradesh"],
        isStateScheme: true
    },
    {
        id: "punjab-roads",
        name: "Punjab Rural Roads Scheme",
        shortName: "Rural Roads",
        description: "Connecting farmlands to markets through rural road infrastructure.",
        benefits: [
            "Farm to market road connectivity",
            "Reduced transportation cost",
            "Better price realization"
        ],
        eligibility: [
            "Punjab farmers",
            "Rural areas",
            "FPOs and cooperatives"
        ],
        amount: "Infrastructure Development",
        applyLink: "https://punjab.gov.in",
        category: "infrastructure",
        icon: "🛣️",
        states: ["punjab"],
        isStateScheme: true
    },
    {
        id: "punjab-flodd-relief",
        name: "Punjab Flood Relief Scheme",
        shortName: "Flood Relief",
        description: "Compensation and relief for farmers affected by floods in Punjab.",
        benefits: [
            "Crop loss compensation",
            "Input subsidy for re-sowing",
            "Free seeds and fertilizers"
        ],
        eligibility: [
            "Punjab farmers affected by floods",
            "Verified flood affected areas",
            "All farmer categories"
        ],
        amount: "₹15,000-50,000/affected hectare",
        applyLink: "https://punjabagriculture.gov.in",
        category: "financial",
        icon: "🌊",
        states: ["punjab"],
        isStateScheme: true
    },
    {
        id: "gujarat-kisan",
        name: "Gujarat Kisan Panjab Purti Yojana",
        shortName: "Kisan Panjab Purti",
        description: "Financial assistance scheme for Gujarat farmers.",
        benefits: [
            "Direct benefit to farmers",
            "Input cost support",
            "Insurance coverage"
        ],
        eligibility: [
            "Gujarat farmers",
            "Landholding farmers",
            "Gujarat residents"
        ],
        amount: "₹6,000/year",
        applyLink: "https://gujarat.gov.in",
        category: "financial",
        icon: "🔵",
        states: ["gujarat"],
        isStateScheme: true
    },
    {
        id: "gujarat-agri-irrigation",
        name: "Gujarat Saur Krushi Vima Yojana",
        shortName: "Saur Krushi Vima",
        description: "Solar irrigation pump scheme for Gujarat farmers.",
        benefits: [
            "Subsidy on solar pumps",
            "Free electricity for irrigation",
            "Reduce diesel costs"
        ],
        eligibility: [
            "Gujarat farmers",
            "Small & marginal farmers priority",
            "Land with irrigation potential"
        ],
        amount: "Up to 90% subsidy",
        applyLink: "https://geda.gujarat.gov.in",
        category: "infrastructure",
        icon: "☀️",
        states: ["gujarat"],
        isStateScheme: true
    },
    {
        id: "wb-krishak",
        name: "West Bengal Krishak Bandhu",
        shortName: "Krishak Bandhu",
        description: "Financial assistance and insurance for West Bengal farmers.",
        benefits: [
            "₹10,000 annual assistance",
            "Free life insurance",
            "Accident insurance coverage"
        ],
        eligibility: [
            "WB farmers with land",
            "Above 18 years age",
            "WB residents"
        ],
        amount: "₹10,000/year + insurance",
        applyLink: "https://wb.gov.in",
        category: "financial",
        icon: "🟡",
        states: ["west bengal"],
        isStateScheme: true
    },
    {
        id: "wb-soil-health",
        name: "West Bengal Soil Health Mission",
        shortName: "Soil Health Mission",
        description: "Free soil testing and fertilizer distribution in West Bengal.",
        benefits: [
            "Free soil testing",
            "Fertilizer at subsidized rates",
            "Expert recommendations"
        ],
        eligibility: [
            "WB farmers",
            "All landholding categories",
            "Small farmers priority"
        ],
        amount: "Free testing + subsidy",
        applyLink: "https://wbagridept.gov.in",
        category: "infrastructure",
        icon: "🧱",
        states: ["west bengal"],
        isStateScheme: true
    },
    {
        id: "tn-makkalai",
        name: "Tamil Nadu Uzhavananmai",
        shortName: "Uzhavananmai",
        description: "Tamil Nadu agricultural development scheme for farmers.",
        benefits: [
            "Free goats and poultry",
            "Agricultural equipment subsidy",
            "Micro irrigation support"
        ],
        eligibility: [
            "TN farmers",
            "Small & marginal farmers",
            "Dairy farmers"
        ],
        amount: "Variable benefits",
        applyLink: "https://tn.gov.in",
        category: "financial",
        icon: "🟣",
        states: ["tamil nadu"],
        isStateScheme: true
    },
    {
        id: "tn-agri-infrastructure",
        name: "Tamil Nadu Agricultural Infrastructure Fund",
        shortName: "Agri Infrastructure",
        description: "Loan and subsidy for agricultural infrastructure in Tamil Nadu.",
        benefits: [
            "Low interest loans",
            "Warehouse construction subsidy",
            "Cold storage support"
        ],
        eligibility: [
            "TN farmers and FPOs",
            "Agripreneurs",
            "Cooperatives"
        ],
        amount: "3% interest subsidy",
        applyLink: "https://tn.gov.in",
        category: "infrastructure",
        icon: "🏭",
        states: ["tamil nadu"],
        isStateScheme: true
    },
    {
        id: "karnataka-raitamitra",
        name: "Karnataka Raitamitra Scheme",
        shortName: "Raitamitra",
        description: "Financial assistance for farmers in Karnataka.",
        benefits: [
            "₹10,000 per year to farmers",
            "Free insurance coverage",
            "Educational support for children"
        ],
        eligibility: [
            "Karnataka farmers",
            "Landholding farmers",
            "Karnataka residents"
        ],
        amount: "₹10,000/year + benefits",
        applyLink: "https://raitamitra.karnataka.gov.in",
        category: "financial",
        icon: "🟢",
        states: ["karnataka"],
        isStateScheme: true
    },
    {
        id: "karnataka-miscellaneous",
        name: "Karnataka Farm Input Subsidy",
        shortName: "Farm Input Subsidy",
        description: "Subsidy on agricultural inputs for Karnataka farmers.",
        benefits: [
            "Seeds subsidy",
            "Fertilizer support",
            "Pesticide assistance"
        ],
        eligibility: [
            "Karnataka farmers",
            "Affected by natural calamities",
            "All categories"
        ],
        amount: "Variable subsidy",
        applyLink: "https://raitamitra.karnataka.gov.in",
        category: "financial",
        icon: "🌱",
        states: ["karnataka"],
        isStateScheme: true
    },
    {
        id: "ap-yanadri",
        name: "Andhra Pradesh YSR Rythu Kalyana Pathakam",
        shortName: "Rythu Kalyana",
        description: "Free seed and input distribution for Andhra Pradesh farmers.",
        benefits: [
            "Free seeds distribution",
            "Free fertilizers",
            "Zero interest credit cards"
        ],
        eligibility: [
            "AP farmers",
            "Landless farmers also eligible",
            "AP residents"
        ],
        amount: "Free inputs + credit",
        applyLink: "https://ap.gov.in",
        category: "financial",
        icon: "🔶",
        states: ["andhra pradesh"],
        isStateScheme: true
    },
    {
        id: "ap-insurance",
        name: "Andhra Pradesh Crop Insurance",
        shortName: "AP Crop Insurance",
        description: "Comprehensive crop insurance for Andhra Pradesh farmers.",
        benefits: [
            "Full crop loss coverage",
            "Low premium",
            "Quick claim settlement"
        ],
        eligibility: [
            "AP farmers",
            "All crops covered",
            "Both loanee and non-loanee"
        ],
        amount: "Full sum insured",
        applyLink: "https://ap.gov.in",
        category: "insurance",
        icon: "🛡️",
        states: ["andhra pradesh"],
        isStateScheme: true
    },
    {
        id: "mp-kisan",
        name: "Madhya Pradesh Kisan Kalyan Yojana",
        shortName: "MP Kisan Kalyan",
        description: "Welfare scheme for farmers in Madhya Pradesh.",
        benefits: [
            "Direct financial assistance",
            "Insurance coverage",
            "Agricultural equipment support"
        ],
        eligibility: [
            "MP farmers",
            "Landholding farmers",
            "Small & marginal farmers"
        ],
        amount: "₹6,000/year + benefits",
        applyLink: "https://mp.gov.in",
        category: "financial",
        icon: "🟠",
        states: ["madhya pradesh"],
        isStateScheme: true
    },
    {
        id: "mp-bhu-lakshmi",
        name: "Madhya Pradesh Bhu-Lakshmi Scheme",
        shortName: "Bhu-Lakshmi",
        description: "Land ownership digitization for MP farmers.",
        benefits: [
            "Digital land records",
            "Easy loan access",
            "Land title security"
        ],
        eligibility: [
            "MP landowners",
            "Farmers with agricultural land",
            "MP residents"
        ],
        amount: "Free Service",
        applyLink: "https://mp.gov.in",
        category: "infrastructure",
        icon: "📜",
        states: ["madhya pradesh"],
        isStateScheme: true
    },
    {
        id: "rajasthan-indira",
        name: "Rajasthan Indira Rashtriya Ganga",
        shortName: "Indira Ganga",
        description: "Irrigation and water security scheme for Rajasthan farmers.",
        benefits: [
            "Canal irrigation access",
            "Drip irrigation subsidy",
            "Water harvesting structures"
        ],
        eligibility: [
            "Rajasthan farmers",
            "Areas with irrigation potential",
            "Small & marginal farmers"
        ],
        amount: "Up to 70% subsidy",
        applyLink: "https://raj agritech.rajasthan.gov.in",
        category: "infrastructure",
        icon: "💧",
        states: ["rajasthan"],
        isStateScheme: true
    },
    {
        id: "rajasthan-bhamashah",
        name: "Rajasthan Bhamashah Yojana",
        shortName: "Bhamashah",
        description: "Direct benefit transfer scheme for Rajasthan farmers.",
        benefits: [
            "Direct bank transfer",
            "Social security benefits",
            "Healthcare coverage"
        ],
        eligibility: [
            "Rajasthan residents",
            "Farmers and laborers",
            "Women headed families"
        ],
        amount: "₹6,000/year + benefits",
        applyLink: "https://bhamashah.rajasthan.gov.in",
        category: "financial",
        icon: "🟣",
        states: ["rajasthan"],
        isStateScheme: true
    },
    {
        id: "haryana-kisan",
        name: "Haryana Kisan Kalyan Pradhikaran",
        shortName: "Haryana Kisan",
        description: "Agricultural development and financial support for Haryana farmers.",
        benefits: [
            "₹6,000 annual support",
            "Crop insurance subsidy",
            "Agricultural advisory services"
        ],
        eligibility: [
            "Haryana farmers",
            "Landholding farmers",
            "Haryana residents"
        ],
        amount: "₹6,000/year + benefits",
        applyLink: "https://haryana.gov.in",
        category: "financial",
        icon: "🟡",
        states: ["haryana"],
        isStateScheme: true
    },
    {
        id: "haryana-harvest",
        name: "Haryana Harvest Insurance Scheme",
        shortName: "Harvest Insurance",
        description: "Post-harvest loss insurance for Haryana farmers.",
        benefits: [
            "Coverage for crop loss",
            "Storage loss insurance",
            "Transportation loss coverage"
        ],
        eligibility: [
            "Haryana farmers",
            "Warehouse stored crops",
            "All farmer categories"
        ],
        amount: "Full sum insured",
        applyLink: "https://haryana.gov.in",
        category: "insurance",
        icon: "🌾",
        states: ["haryana"],
        isStateScheme: true
    }
];

export const allSchemesData = [...schemesData, ...stateSchemesData];

export const getSchemeById = (id: string): Scheme | undefined => {
    return allSchemesData.find(scheme => scheme.id === id);
};

export const getSchemesByCategory = (category: string): Scheme[] => {
    return allSchemesData.filter(scheme => scheme.category === category);
};

export const getSchemesByState = (state: string): Scheme[] => {
    const stateKey = state.toLowerCase();
    return allSchemesData.filter(scheme => 
        scheme.states?.includes(stateKey)
    );
};

export const searchSchemes = (query: string): Scheme[] => {
    const lowerQuery = query.toLowerCase();
    return allSchemesData.filter(scheme => 
        scheme.name.toLowerCase().includes(lowerQuery) ||
        scheme.description.toLowerCase().includes(lowerQuery) ||
        scheme.benefits.some(b => b.toLowerCase().includes(lowerQuery))
    );
};
