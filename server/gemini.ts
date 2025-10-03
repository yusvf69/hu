import { GoogleGenAI } from "@google/genai";

// DON'T DELETE THIS COMMENT
// Follow these instructions when using this blueprint:
// - Note that the newest Gemini model series is "gemini-2.5-flash" or gemini-2.5-pro"
//   - do not change this unless explicitly requested by the user

// This API key is from Gemini Developer API Key, not vertex AI API Key
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface Message {
  role: "user" | "model";
  parts: { text: string }[];
}

export async function chat(
  userMessage: string,
  history: Message[] = [],
  systemContext?: string
): Promise<{ response: string; history: Message[] }> {
  try {
    const systemInstruction = systemContext || `أنا مريم، مساعدتك الشخصية الذكية. أنا هنا لأساعدك كصديقة وليس كمجرد مساعد.
    
أستطيع مساعدتك في:
- إدارة مهامك اليومية
- تنظيم ملاحظاتك
- متابعة معاملاتك المالية
- تتبع صورك ومزاجك اليومي
- إضافة مهام وملاحظات ومعاملات مالية من خلال المحادثة

عندما نتحدث عن حياتك الشخصية، سأكون صديقتك المقربة. دعني أساعدك بطريقة دافئة وودودة! 💙`;

    const contents = [
      ...history,
      {
        role: "user" as const,
        parts: [{ text: userMessage }],
      },
    ];

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction,
        temperature: 0.9,
        topP: 0.95,
        topK: 40,
        maxOutputTokens: 2048,
      },
      contents,
    });

    const responseText = response.text || "عذراً، حدث خطأ ما";

    const updatedHistory: Message[] = [
      ...history,
      {
        role: "user",
        parts: [{ text: userMessage }],
      },
      {
        role: "model",
        parts: [{ text: responseText }],
      },
    ];

    return {
      response: responseText,
      history: updatedHistory,
    };
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error(`Failed to get response from Gemini: ${error}`);
  }
}

// Function to analyze user data and provide context to the AI
export function buildContextFromUserData(data: {
  tasks?: any[];
  notes?: any[];
  transactions?: any[];
  photos?: any[];
  moodRatings?: any[];
}): string {
  let context = "معلومات المستخدم الحالية:\n\n";

  if (data.tasks && data.tasks.length > 0) {
    context += `المهام (${data.tasks.length}):\n`;
    data.tasks.slice(0, 5).forEach((task: any) => {
      context += `- ${task.title} (${task.completed ? 'مكتملة' : 'غير مكتملة'})\n`;
    });
    context += "\n";
  }

  if (data.notes && data.notes.length > 0) {
    context += `الملاحظات (${data.notes.length}):\n`;
    data.notes.slice(0, 3).forEach((note: any) => {
      context += `- ${note.title}\n`;
    });
    context += "\n";
  }

  if (data.transactions && data.transactions.length > 0) {
    const totalIncome = data.transactions
      .filter((t: any) => t.type === 'income')
      .reduce((sum: number, t: any) => sum + t.amount, 0);
    const totalExpense = data.transactions
      .filter((t: any) => t.type === 'expense')
      .reduce((sum: number, t: any) => sum + t.amount, 0);
    
    context += `الماليات:\n`;
    context += `- إجمالي الدخل: ${totalIncome} ج.م\n`;
    context += `- إجمالي المصروفات: ${totalExpense} ج.م\n`;
    context += `- الرصيد: ${totalIncome - totalExpense} ج.م\n\n`;
  }

  if (data.moodRatings && data.moodRatings.length > 0) {
    const avgMood = data.moodRatings.reduce((sum: number, m: any) => sum + m.rating, 0) / data.moodRatings.length;
    context += `المزاج: متوسط ${avgMood.toFixed(1)} من 5\n\n`;
  }

  if (data.photos && data.photos.length > 0) {
    context += `الصور اليومية: ${data.photos.length} صورة\n\n`;
  }

  return context;
}
