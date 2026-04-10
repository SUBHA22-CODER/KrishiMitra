import { GoogleGenerativeAI } from "@google/generative-ai";
import { allSchemesData, searchSchemes, getSchemesByState, Scheme } from "@/lib/schemesData";

interface SchemeSearchRequest {
    query: string;
    location?: string;
    category?: string;
}

export async function POST(req: Request) {
    try {
        const { query, location, category }: SchemeSearchRequest = await req.json();

        if (!query && !category) {
            throw new Error("Query or category is required");
        }

        if (!process.env.GEMINI_API_KEY) {
            throw new Error("API KEY MISSING");
        }

        let matchingSchemes = allSchemesData;
        
        if (query) {
            matchingSchemes = searchSchemes(query);
        }
        
        if (category && category !== "all") {
            matchingSchemes = matchingSchemes.filter((s: Scheme) => s.category === category);
        }

        if (location) {
            const stateSchemes = getSchemesByState(location);
            const stateSchemesFiltered = stateSchemes.filter((s: Scheme) => {
                if (query && !searchSchemes(query).some(ss => ss.id === s.id)) {
                    return false;
                }
                if (category && category !== "all" && s.category !== category) {
                    return false;
                }
                return true;
            });
            matchingSchemes = [...stateSchemesFiltered, ...matchingSchemes.filter(m => !stateSchemes.some(s => s.id === m.id))];
        }

        // If query is detailed, use Gemini for personalized recommendations
        if (query && query.length > 20) {
            try {
                const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
                const model = genAI.getGenerativeModel({
                    model: "gemini-2.5-flash",
                });

                const schemeNames = allSchemesData.map((s: Scheme) => s.shortName).join(", ");
                
                const prompt = `You are an agricultural scheme expert for India.
Based on this farmer's profile/query: "${query}"
${location ? `Location: ${location}` : ''}

From these schemes: ${schemeNames}

Return ONLY a JSON array of the most relevant schemes (max 3) with this structure:
[
  {
    "id": "scheme-id",
    "relevance": "High/Medium/Low",
    "reason": "One sentence why this matches"
  }
]

Match based on:
- Small/marginal farmers → PM-KISAN, KCC
- Crop insurance → PMFBY
- Irrigation/water → PMKSY
- Marketing → e-NAM, FPO
- Soil testing → Soil Health Card
- General financial → PM-KISAN, KCC

Return ONLY the JSON array.`;

                const result = await model.generateContent(prompt);
                const text = result.response.text();

                let jsonString = text;
                if (text.includes("[")) {
                    jsonString = text.substring(text.indexOf("["), text.lastIndexOf("]") + 1);
                }

                const aiRecommendations = JSON.parse(jsonString);
                
                // Reorder schemes based on AI recommendations
                const reorderedSchemes = aiRecommendations.map((rec: any) => {
                    const scheme = matchingSchemes.find((s: Scheme) => s.id === rec.id);
                    if (scheme) {
                        return { ...scheme, relevance: rec.relevance, reason: rec.reason };
                    }
                    return null;
                }).filter(Boolean);

                // Add any schemes not in AI recommendations
                const aiIds = aiRecommendations.map((r: any) => r.id);
                const remainingSchemes = matchingSchemes.filter((s: Scheme) => !aiIds.includes(s.id));
                
                const finalSchemes = [...reorderedSchemes, ...remainingSchemes];

                return Response.json({
                    success: true,
                    schemes: finalSchemes,
                    count: finalSchemes.length
                });
            } catch (aiError) {
                console.error("AI Error:", aiError);
                // Fallback to local search
            }
        }

        return Response.json({
            success: true,
            schemes: matchingSchemes,
            count: matchingSchemes.length
        });

    } catch (err) {
        console.error("Schemes API Error:", err);
        return Response.json({
            success: false,
            error: "Failed to fetch schemes",
            schemes: allSchemesData
        });
    }
}
