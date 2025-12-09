import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // Ensure this is set in your environment
const ai = new GoogleGenAI({ apiKey });

export const geminiService = {
  /**
   * Generates a concise executive summary based on revenue and occupancy data.
   */
  async generateReportAnalysis(revenueData: any[], occupancyData: any[]): Promise<string> {
    if (!apiKey) return "API Key missing. Cannot generate AI analysis.";
    
    try {
      const prompt = `
        As a Hotel Manager assistant, analyze this data and give a 3-sentence executive summary highlighting trends and action items.
        
        Revenue Data (last 6 months): ${JSON.stringify(revenueData)}
        Occupancy Snapshot: ${JSON.stringify(occupancyData)}
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      return response.text || "No analysis generated.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Failed to generate analysis due to an API error.";
    }
  },

  /**
   * Generates an attractive marketing description for a room.
   */
  async generateRoomDescription(roomType: string, amenities: string[]): Promise<string> {
    if (!apiKey) return "API Key missing.";

    try {
      const prompt = `Write a luxurious, short (50 words) marketing description for a hotel room.
      Type: ${roomType}
      Features: ${amenities.join(', ')}.
      Tone: Elegant, inviting.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      return response.text || "Description unavailable.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Failed to generate description.";
    }
  }
};