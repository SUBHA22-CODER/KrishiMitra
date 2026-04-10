import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        
        const { crop, soil, weather, location, language, imageBase64 } = body;

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

        // Always use 2.5-flash since we might send multimodal (image + text)
        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash",
        });

        const prompt = `
You are an expert agriculture advisor and plant pathologist.

Context:
- Crop: ${crop || "Not provided"}
- Soil: ${soil || "Not provided"}
- Weather: ${weather || "Not provided"}
- Location: ${location || "Not provided"}
- Preferred Language: ${language || "English"}

${imageBase64 ? "I have also provided an image of the plant. Analyze it for any diseases, pests, or deficiencies." : ""}

Based on the provided ${imageBase64 ? "image and " : ""}context, please provide a comprehensive diagnosis and advice.
Respond entirely in the requested language: ${language || "English"}.

Return ONLY a JSON object with this exact structure:
{
  "problem": "Identify the disease, pest, or general problem based on the image (if provided) and context. Be specific.",
  "severity": "One of: Low, Medium, or High",
  "cureTimeline": "Estimated time to cure (e.g., 7-10 days, 2 weeks, ongoing management)",
  "solution": "Provide clear, actionable treatment steps or solutions.",
  "tips": ["Tip 1", "Tip 2", "Tip 3"]
}
`;

        const requestContent: any[] = [prompt];
        
        if (imageBase64) {
            requestContent.push({
                inlineData: {
                    data: imageBase64,
                    mimeType: "image/jpeg",
                },
            });
        }

        const result = await model.generateContent(requestContent);
        const text = result.response.text();
        console.log("Advisor API response:", text);

        // Safely extract JSON
        const match = text.match(/\{[\s\S]*\}/);
        
        if (!match) {
            throw new Error("Invalid output format from AI");
        }

        const parsed = JSON.parse(match[0]);
        // Ensure all required fields exist
        return Response.json({
            problem: parsed.problem || "Unknown problem",
            severity: parsed.severity || "Medium",
            cureTimeline: parsed.cureTimeline || "7-10 days",
            solution: parsed.solution || "Consult local agriculture expert",
            tips: parsed.tips || ["Monitor plant health", "Ensure proper watering"]
        });
    } catch (err) {
        console.error("Advisor/Scanner API Error:", err);
        return Response.json({
            problem: "An error occurred while analyzing.",
            severity: "Unknown",
            cureTimeline: "Check connection",
            solution: "Please check your network and try again. Make sure your GEMINI_API_KEY is active.",
            tips: ["Ensure the image is clear", "Provide as much text context as possible"],
        }, { status: 200 }); // Returning 200 with fallback data for graceful UI degradation
    }
}