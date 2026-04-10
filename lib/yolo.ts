import * as tf from "@tensorflow/tfjs";
import * as cocoSsd from "@tensorflow-models/coco-ssd";

let model: cocoSsd.ObjectDetection | null = null;

export async function loadDetectionModel(): Promise<cocoSsd.ObjectDetection> {
    if (model) return model;
    
    await tf.setBackend("webgl");
    await tf.ready();
    
    model = await cocoSsd.load({
        base: "lite_mobilenet_v2",
    });
    
    console.log("COCO-SSD model loaded");
    return model;
}

export interface DetectionResult {
    class: string;
    score: number;
    bbox: [number, number, number, number];
}

export async function detectPlants(imageElement: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement): Promise<DetectionResult[]> {
    const detectionModel = await loadDetectionModel();
    
    const predictions = await detectionModel.detect(imageElement);
    
    const plantRelated = predictions.filter((p) => {
        const className = p.class.toLowerCase();
        return className.includes("plant") || 
               className.includes("leaf") || 
               className.includes("tree") || 
               className.includes("flower") ||
               className.includes("vegetable") ||
               className.includes("fruit");
    });
    
    if (plantRelated.length === 0) {
        return predictions.slice(0, 3).map((p) => ({
            class: p.class,
            score: p.score,
            bbox: p.bbox as [number, number, number, number],
        }));
    }
    
    return plantRelated.map((p) => ({
        class: p.class,
        score: p.score,
        bbox: p.bbox as [number, number, number, number],
    }));
}

export function cropImage(
    imageElement: HTMLImageElement,
    bbox: [number, number, number, number]
): string {
    const [x, y, width, height] = bbox;
    
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Could not get canvas context");
    
    ctx.drawImage(
        imageElement,
        x,
        y,
        width,
        height,
        0,
        0,
        width,
        height
    );
    
    return canvas.toDataURL("image/jpeg", 0.9).split(",")[1];
}

export function drawDetections(
    canvas: HTMLCanvasElement,
    image: HTMLImageElement,
    detections: DetectionResult[]
): void {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    canvas.width = image.width;
    canvas.height = image.height;
    
    ctx.drawImage(image, 0, 0);
    
    detections.forEach((det) => {
        const [x, y, width, height] = det.bbox;
        
        ctx.strokeStyle = "#00FF00";
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, width, height);
        
        ctx.fillStyle = "#00FF00";
        ctx.font = "bold 16px sans-serif";
        ctx.fillText(
            `${det.class} (${Math.round(det.score * 100)}%)`,
            x,
            y > 20 ? y - 5 : y + 20
        );
    });
}
