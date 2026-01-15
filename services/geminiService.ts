
import { GoogleGenAI, Type } from "@google/genai";
import { CreativeMode } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateCreativeContent(mode: CreativeMode, config: any): Promise<string> {
  let prompt = "";

  switch (mode) {
    case CreativeMode.NOVEL:
      prompt = `Buatkan draf awal untuk sebuah novel bergenre ${config.genre}. 
      Premis: ${config.premise}. 
      Nada cerita: ${config.tone}. 
      Harap berikan Judul yang menarik, Outline singkat (5 bab), dan tuliskan Bab 1 secara lengkap dengan gaya penulisan sastra yang mendalam.`;
      break;
    case CreativeMode.PUISI:
      prompt = `Buatkan sebuah puisi kontemporer yang mendalam dengan tema: ${config.theme}. 
      Gaya penulisan: ${config.style}. 
      Gunakan diksi yang indah, metafora yang kuat, dan rima yang tidak kaku. Berikan judul yang puitis.`;
      break;
    case CreativeMode.PANTUN:
      prompt = `Buatkan minimal 3 buah pantun nasihat atau jenaka (pilih yang sesuai) dengan tema: ${config.theme}. 
      Pastikan mengikuti aturan pantun Indonesia: 4 baris per bait, rima a-b-a-b, 2 baris sampiran dan 2 baris isi.`;
      break;
  }

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      temperature: 0.8,
      topP: 0.9,
      thinkingConfig: { thinkingBudget: 4000 }
    },
  });

  return response.text || "Maaf, terjadi kesalahan saat merangkai kata.";
}
