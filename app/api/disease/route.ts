import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: Request) {
    try {
        const { imageBase64 } = await req.json();

        if (!imageBase64) {
            throw new Error("No image data provided");
        }

        console.log("Image received");

        if (!process.env.GEMINI_API_KEY) {
            throw new Error("API KEY MISSING");
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash",
        });

        const prompt = `You are an expert plant pathologist.
Analyze the plant leaf image carefully.

Identify and return ONLY JSON with these exact fields:
{
  "disease": "exact disease name or Healthy",
  "severity": "One of: Low, Medium, or High",
  "cureTimeline": "Estimated time to cure (e.g., 7-10 days, 2 weeks, ongoing management)",
  "solution": "clear treatment steps",
  "tips": ["tip1", "tip2", "tip3"]
}`;

        const result = await model.generateContent([
            prompt,
            {
                inlineData: {
                    data: imageBase64,
                    mimeType: "image/jpeg",
                },
            },
        ]);

        const text = result.response.text();
        console.log("Gemini raw response:", text);

        let jsonString = text;
        if (text.includes("{")) {
            jsonString = text.substring(
                text.indexOf("{"),
                text.lastIndexOf("}") + 1
            );
        }

        let parsed;
        try {
            parsed = JSON.parse(jsonString);
        } catch {
            parsed = {
                disease: "Possible infection detected",
                severity: "Medium",
                cureTimeline: "7-10 days",
                solution: "Apply fungicide and monitor plant health",
                tips: ["Ensure proper lighting", "Avoid overwatering", "Isolate affected plant"]
            };
        }

        return Response.json(parsed);

    } catch (err) {
        console.error("ERROR:", err);

        return Response.json({
            disease: "API Error",
            severity: "Unknown",
            cureTimeline: "Check connection",
            solution: "Check API key and restart server",
            tips: ["Fix GEMINI_API_KEY", "Restart npm run dev"],
        });
    }
}
