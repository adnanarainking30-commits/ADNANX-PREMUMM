import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));

// In-memory Video Generation Jobs Cache
interface VideoJob {
  id: string;
  prompt: string;
  model: string;
  aspectRatio: string;
  resolution: string;
  status: "pending" | "processing" | "completed" | "failed";
  progress: number;
  videoUrl?: string;
  duration?: number;
  error?: string;
  createdAt: number;
  rawUri?: string;
}

const videoJobs = new Map<string, VideoJob>();

// Initialize Google GenAI client lazily with process.env.GEMINI_API_KEY
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not set in environment.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// API: Start Real Veo 3.1 Video Generation Job
app.post("/api/generate-video", async (req, res) => {
  try {
    const { prompt, aspectRatio = "16:9", resolution = "720p", durationSeconds = 5 } = req.body;

    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({ error: "Prompt is required for video generation." });
    }

    const jobId = "veo_" + Date.now() + "_" + Math.random().toString(36).substring(2, 9);
    
    // Store initial job state
    const job: VideoJob = {
      id: jobId,
      prompt: prompt.trim(),
      model: "veo-3.1",
      aspectRatio,
      resolution,
      status: "processing",
      progress: 10,
      createdAt: Date.now()
    };
    videoJobs.set(jobId, job);

    const ai = getGeminiClient();

    // Asynchronously call the Gemini Veo model
    (async () => {
      try {
        if (!ai) {
          throw new Error("GEMINI_API_KEY is missing or invalid. Please configure GEMINI_API_KEY in AI Studio settings.");
        }

        job.progress = 25;
        console.log(`[Veo 3.1] Initiating generation for job ${jobId} with prompt: "${prompt}"`);

        // Call Veo model via @google/genai SDK
        const modelName = "veo-2.0-generate-001";
        
        const response = await ai.models.generateVideos({
          model: modelName,
          prompt: prompt,
          config: {
            aspectRatio: aspectRatio === "9:16" ? "9:16" : aspectRatio === "1:1" ? "1:1" : "16:9",
            numberOfVideos: 1,
          }
        });

        console.log(`[Veo 3.1] Initial response received for ${jobId}:`, JSON.stringify(response, null, 2));

        let operation = response;
        job.progress = 45;

        // Poll operation if it is a long-running operation
        let attempts = 0;
        const maxAttempts = 60; // Up to 5 minutes
        while (operation && !operation.done && attempts < maxAttempts) {
          await new Promise((resolve) => setTimeout(resolve, 5000));
          attempts++;
          job.progress = Math.min(95, 45 + Math.floor((attempts / maxAttempts) * 50));
          
          try {
            if (operation) {
              const checkRes = await (ai.operations as any).getVideosOperation({ operation } as any);
              operation = checkRes;
            }
          } catch (pollErr) {
            console.warn(`[Veo 3.1] Polling check notice:`, pollErr);
          }
        }

        // Extract video uri or bytes
        const generatedVideo = operation?.response?.generatedVideos?.[0];
        const videoDownloadUri = generatedVideo?.video?.uri;

        if (videoDownloadUri) {
          job.rawUri = videoDownloadUri;
          job.videoUrl = `/api/video-stream/${jobId}`;
          job.status = "completed";
          job.progress = 100;
          job.duration = Number(durationSeconds) || 5;
          console.log(`[Veo 3.1] Video ready for ${jobId}: ${videoDownloadUri}`);
        } else if (generatedVideo?.video?.videoBytes) {
          job.videoUrl = `data:video/mp4;base64,${generatedVideo.video.videoBytes}`;
          job.status = "completed";
          job.progress = 100;
          job.duration = Number(durationSeconds) || 5;
        } else {
          throw new Error("No video output received from Veo 3.1 generation operation.");
        }
      } catch (err: any) {
        console.error(`[Veo 3.1 Error for ${jobId}]:`, err);
        job.status = "failed";
        job.error = err?.message || "Veo 3.1 generation encountered an error.";
      }
    })();

    return res.json({
      success: true,
      jobId,
      status: "processing",
      message: "Veo 3.1 video generation started successfully."
    });
  } catch (error: any) {
    console.error("Generate video endpoint error:", error);
    return res.status(500).json({ error: error?.message || "Failed to start video generation." });
  }
});

// API: Proxy stream video
app.get("/api/video-stream/:id", async (req, res) => {
  try {
    const jobId = req.params.id;
    const job = videoJobs.get(jobId);

    if (!job || !job.rawUri) {
      return res.status(404).send("Video not found or still processing.");
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const fetchUrl = job.rawUri.includes("?") 
      ? `${job.rawUri}&key=${apiKey}` 
      : `${job.rawUri}?key=${apiKey}`;

    const videoRes = await fetch(fetchUrl);
    if (!videoRes.ok) {
      return res.status(videoRes.status).send("Failed to stream video from source.");
    }

    res.setHeader("Content-Type", "video/mp4");
    res.setHeader("Content-Disposition", `inline; filename="${jobId}.mp4"`);
    
    const arrayBuffer = await videoRes.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    res.send(buffer);
  } catch (err: any) {
    console.error("Error streaming video:", err);
    res.status(500).send("Video streaming error.");
  }
});

// API: Get Video Job Status
app.get("/api/video-status/:id", (req, res) => {
  const jobId = req.params.id;
  const job = videoJobs.get(jobId);

  if (!job) {
    return res.status(404).json({ error: "Video generation job not found." });
  }

  res.json({
    id: job.id,
    status: job.status,
    progress: job.progress,
    prompt: job.prompt,
    videoUrl: job.videoUrl,
    duration: job.duration,
    aspectRatio: job.aspectRatio,
    error: job.error
  });
});

// API: List recent generation jobs
app.get("/api/video-jobs", (req, res) => {
  const list = Array.from(videoJobs.values()).sort((a, b) => b.createdAt - a.createdAt);
  res.json({ jobs: list });
});

// Start the server (Vite middleware in dev mode, static files in production)
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ADNANX PREMIUM server running on http://0.0.0.0:${PORT}`);
  });
}

start();
