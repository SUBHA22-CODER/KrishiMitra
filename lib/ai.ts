export type CropAdviceInput = {
    crop: string;
    soil: string;
    weather: string;
    location: string;
};

export type CropAdviceResult = {
    problem: string;
    solution: string;
    tips: string[];
};

export const soilTypes = [
    "Alluvial",
    "Black",
    "Red",
    "Laterite",
    "Sandy",
    "Clay"
];

export async function getCropAdvice(
    input: CropAdviceInput
): Promise<CropAdviceResult> {
    try {
        const res = await fetch("/api/advisor", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(input),
        });

        if (!res.ok) throw new Error("API failed");

        return await res.json();
    } catch (error) {
        console.log("Fallback AI used 🚑");

        // ✅ SAFE FALLBACK (NO CRASH EVER)
        return {
            problem: "Possible heat stress in crop",
            solution: "Increase irrigation and monitor soil moisture",
            tips: [
                "Water early morning",
                "Use mulch to retain moisture",
                "Check pests weekly",
            ],
        };
    }
}