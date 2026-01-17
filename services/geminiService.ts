
import { GoogleGenAI } from "@google/genai";

// Always use the standard initialization format for GoogleGenAI with process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateFortune = async (nftName: string, rarity: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Bạn đã nhận được NFT "${nftName}" với độ hiếm "${rarity}". Hãy viết một câu chúc Tết ngắn gọn (dưới 30 chữ), mang ý nghĩa may mắn và phù hợp với tên của NFT này.`,
    });
    return response.text || "Chúc mừng năm mới, vạn sự như ý!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Năm mới an khang thịnh vượng, phát tài phát lộc!";
  }
};
