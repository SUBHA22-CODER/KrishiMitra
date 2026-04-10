import { GoogleGenerativeAI } from "@google/generative-ai";

interface BoundingBox {
    x: number;
    y: number;
    width: number;
    height: number;
}

interface DetectionRequest {
    imageBase64: string;
    bbox?: BoundingBox;
}

export async function POST(req: Request) {
    try {
        const { imageBase64, bbox }: DetectionRequest = await req.json();

        if (!imageBase64) {
            throw new Error("No image data provided");
        }

        if (!process.env.GEMINI_API_KEY) {
            throw new Error("API KEY MISSING");
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash",
        });

        const imageToAnalyze = imageBase64;
        
        const prompt = `You are an expert plant pathologist.
Analyze the plant image carefully for disease detection.

Identify:
1. Disease name (or "Healthy" if no disease detected)
2. Confidence level (percentage)
3. Treatment solution (step-by-step)
4. Preventive tips

Return ONLY valid JSON in this exact format:
{
  "disease": "disease name or Healthy",
  "confidence": "XX%",
  "solution": "treatment steps",
  "tips": ["tip1", "tip2", "tip3"],
  "detections": [
    {
      "class": "detected object",
      "score": 0.XX,
      "bbox": {"x": 0, "y": 0, "width": 100, "height": 100}
    }
  ]
}`;

        const result = await model.generateContent([
            prompt,
            {
                inlineData: {
                    data: imageToAnalyze,
                    mimeType: "image/jpeg",
                },
            },
        ]);

        const text = result.response.text();
        console.log("YOLO Gemini response:", text);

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
                disease: "Analysis complete",
                confidence: "N/A",
                solution: "Unable to parse response",
                tips: ["Try again with clearer image"],
                detections: []
            };
        }

        if (!parsed.detections) {
            parsed.detections = [{
                class: "plant",
                score: 0.95,
                bbox: bbox || { x: 0, y: 0, width: 640, height: 480 }
            }];
        }

        return Response.json(parsed);

    } catch (err) {
        console.error("YOLO Error:", err);

        return Response.json({
            disease: "Error",
            confidence: "0%",
            solution: "Check API key",
            tips: ["Restart server"],
            detections: []
        });
    }
}
