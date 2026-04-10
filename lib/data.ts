// ─── Types ───

export interface WeatherData {
    temp: string;
    humidity: string;
    wind: string;
    condition: string;
}

export interface Task {
    id: number;
    label: string;
    status: "pending" | "done";
}

export interface MarketItem {
    crop: string;
    price: string;
    trend: "up" | "down";
}

export interface MorningBriefData {
    weather: WeatherData;
    tasks: Task[];
    market: MarketItem[];
}

// ─── Mock Data ───

const mockData: MorningBriefData = {
    weather: {
        temp: "32°C",
        humidity: "68%",
        wind: "12 km/h",
        condition: "Partly Cloudy",
    },
    tasks: [
        { id: 1, label: "Water tomato beds", status: "pending" },
        { id: 2, label: "Apply neem spray", status: "done" },
        { id: 3, label: "Check drip valves", status: "pending" },
    ],
    market: [
        { crop: "Tomato", price: "₹28/kg", trend: "up" },
        { crop: "Rice", price: "₹42/kg", trend: "up" },
        { crop: "Wheat", price: "₹31/kg", trend: "down" },
    ],
};

// ─── Fetch Function (simulates API delay) ───

export async function fetchMorningBrief(): Promise<MorningBriefData> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(mockData), 1000);
    });
}
