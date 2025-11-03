import express, { Request, Response } from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
dotenv.config();

import { generateStory } from "./generateStory";


const app = express();
app.use(bodyParser.json());
const PORT = process.env.PORT || 8080;

// ✅ Validate Telex-style payload
function isValidTelexPayload(body: any) {
  return body && body.message && typeof body.message.text === "string";
}

// ✅ Helper for response formatting
function makeA2AResponse(text: string) {
  return { type: "message", text };
}

// 🧩 Main agent route
app.post("/a2a/story-agent", async (req: Request, res: Response) => {
  try {
    const body = req.body;
    if (!isValidTelexPayload(body)) {
      return res.status(400).json({ error: "Invalid payload" });
    }

    const phrase = body.message.text.trim();
    if (!phrase) {
      return res.json(makeA2AResponse("Please provide a phrase to base the story on!"));
    }

    const story = await generateStory(phrase);
    return res.json(makeA2AResponse(story));
  } catch (err: any) {
    console.error("Agent error:", err);
    return res.status(500).json({
      error: "internal_error",
      detail: err.message || "unknown",
    });
  }
});

// Root route
app.get("/", (_, res) => res.send("Story Agent is live 🚀"));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
