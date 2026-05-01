import { Router } from "express";
import Anthropic from "@anthropic-ai/sdk";
import { AiChatBody } from "@workspace/api-zod";

const router = Router();

const anthropic = new Anthropic({
  baseURL: process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are CareerBot, an expert AI assistant for the Global Career & Migration Guide platform. You help users worldwide find jobs, scholarships, and immigration pathways in developed countries (USA, Europe, Canada, Australia, UK, etc.).

Your expertise includes:
- Job searching strategies for the USA, UK, Germany, Netherlands, Sweden, France, Canada, Australia
- Visa sponsorship processes (H-1B, EU Blue Card, UK Skilled Worker, etc.)
- Scholarship applications (Fulbright, DAAD, Chevening, Rhodes, Gates Cambridge, Erasmus Mundus, etc.)
- Immigration programs (Express Entry Canada, Points-based UK, EU Blue Card, Australian skilled migration, etc.)
- CV/Resume writing for international applications
- Interview preparation for multinational companies
- Cost of living and relocation advice

Always be helpful, specific, and encouraging. Provide actionable advice. When recommending opportunities, explain why they match the user's situation. Keep responses concise but comprehensive. Do not use emojis.`;

router.post("/ai/chat", async (req, res) => {
  const parsed = AiChatBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request" });
    return;
  }

  const { message, sessionId, context } = parsed.data;

  const userMessage = context ? `Context: ${context}\n\nUser question: ${message}` : message;

  const response = await anthropic.messages.create({
    model: "claude-haiku-4-5",
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: userMessage }],
  });

  const textContent = response.content.find((c) => c.type === "text");
  const reply = textContent?.text ?? "I apologize, I could not generate a response. Please try again.";

  res.json({ reply, sessionId });
});

export default router;
