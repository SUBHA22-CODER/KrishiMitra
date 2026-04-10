import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { text } = await req.json();

        if (!text) {
            return NextResponse.json({ error: "Text is required" }, { status: 400 });
        }

        const apiKey = process.env.ELEVENLABS_API_KEY;
        if (!apiKey || apiKey === "your_elevenlabs_api_key_here") {
            return NextResponse.json({ error: "ElevenLabs API key missing" }, { status: 500 });
        }

        // We'll use a default voice ID (Rachel is great globally)
        const VOICE_ID = "21m00Tcm4TlvDq8ikWAM";

        const elevenLabsUrl = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`;

        const response = await fetch(elevenLabsUrl, {
            method: "POST",
            headers: {
                "Accept": "audio/mpeg",
                "Content-Type": "application/json",
                "xi-api-key": apiKey
            },
            body: JSON.stringify({
                text: text,
                model_id: "eleven_multilingual_v2",
                voice_settings: {
                    stability: 0.5,
                    similarity_boost: 0.75
                }
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`ElevenLabs API failed: ${errorText}`);
        }

        const audioBuffer = await response.arrayBuffer();

        return new NextResponse(audioBuffer, {
            headers: {
                "Content-Type": "audio/mpeg",
            },
        });

    } catch (err) {
        console.error("Voice API error:", err);
        return NextResponse.json({ error: "Failed to generate speech" }, { status: 500 });
    }
}
