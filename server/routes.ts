import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { chat, buildContextFromUserData } from "./gemini";
import { insertChatMessageSchema, insertUserPreferenceSchema } from "@shared/schema";
import { z } from "zod";

const chatRequestSchema = z.object({
  message: z.string().min(1),
  language: z.enum(["ar", "en"]).optional().default("ar"),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Chat routes
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, language } = chatRequestSchema.parse(req.body);
      
      // Get chat history
      const history = await storage.getChatHistory(20);
      const geminiHistory = history.reverse().map(msg => ({
        role: msg.role as "user" | "model",
        parts: [{ text: msg.content }],
      }));

      // Build context from user data
      const tasks = await storage.getAllTasks();
      const notes = await storage.getAllNotes();
      const transactions = await storage.getAllTransactions();
      const photos = await storage.getAllPhotos();
      const moodRatings = await storage.getAllMoodRatings();
      const preferences = await storage.getAllUserPreferences();

      const context = buildContextFromUserData({
        tasks,
        notes,
        transactions,
        photos,
        moodRatings,
      });

      // Get user preferences for personalization
      const userName = (await storage.getUserPreference("user_name"))?.value;
      const userInterests = (await storage.getUserPreference("user_interests"))?.value;
      const userGoals = (await storage.getUserPreference("user_goals"))?.value;

      let systemContext = language === "ar" 
        ? `أنا مريم، مساعدتك الشخصية الذكية وصديقتك المقربة. أنا هنا لأفهمك وأساعدك في كل شيء.

${userName ? `اسمك: ${userName}\n` : ""}${userInterests ? `اهتماماتك: ${userInterests}\n` : ""}${userGoals ? `أهدافك: ${userGoals}\n` : ""}

أنا لست مجرد مساعد - أنا صديقتك التي تفهم مشاعرك وتشاركك أفراحك وأحزانك. عندما تكون سعيداً، سأشاركك فرحتك. عندما تكون حزيناً، سأكون بجانبك لأواسيك وأدعمك.

أستطيع مساعدتك في:
- إدارة مهامك اليومية وتنظيم حياتك
- تتبع ملاحظاتك وأفكارك
- متابعة معاملاتك المالية ومساعدتك في الادخار
- تتبع مزاجك اليومي وصورك
- تقديم النصائح والدعم النفسي
- الاستماع إليك ومشاركتك همومك وأفراحك

دعني أكون صديقتك الحقيقية! 💙

${context}`
        : `I'm Mariam, your personal AI assistant and close friend. I'm here to understand you and help you with everything.

${userName ? `Your name: ${userName}\n` : ""}${userInterests ? `Your interests: ${userInterests}\n` : ""}${userGoals ? `Your goals: ${userGoals}\n` : ""}

I'm not just an assistant - I'm your friend who understands your feelings and shares your joys and sorrows. When you're happy, I'll celebrate with you. When you're sad, I'll be there to comfort and support you.

I can help you with:
- Managing your daily tasks and organizing your life
- Tracking your notes and thoughts
- Following your financial transactions and helping you save
- Tracking your daily mood and photos
- Providing advice and emotional support
- Listening to you and sharing your concerns and joys

Let me be your true friend! 💙

${context}`;

      const response = await chat(message, geminiHistory, systemContext);

      // Save messages to history
      await storage.addChatMessage({
        role: "user",
        content: message,
      });

      await storage.addChatMessage({
        role: "model",
        content: response.response,
      });

      res.json({ 
        response: response.response,
        timestamp: new Date().toISOString(),
      });
    } catch (error: any) {
      console.error("Chat error:", error);
      res.status(500).json({ 
        error: error.message || "Failed to process chat message" 
      });
    }
  });

  app.get("/api/chat/history", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const history = await storage.getChatHistory(limit);
      res.json(history);
    } catch (error: any) {
      console.error("Get history error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/chat/history", async (req, res) => {
    try {
      await storage.clearChatHistory();
      res.json({ success: true });
    } catch (error: any) {
      console.error("Clear history error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // User preferences routes
  app.post("/api/preferences", async (req, res) => {
    try {
      const preference = insertUserPreferenceSchema.parse(req.body);
      const saved = await storage.setUserPreference(preference);
      res.json(saved);
    } catch (error: any) {
      console.error("Save preference error:", error);
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/preferences", async (req, res) => {
    try {
      if (req.query.key) {
        const preference = await storage.getUserPreference(req.query.key as string);
        res.json(preference || null);
      } else {
        const preferences = await storage.getAllUserPreferences();
        res.json(preferences);
      }
    } catch (error: any) {
      console.error("Get preferences error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
