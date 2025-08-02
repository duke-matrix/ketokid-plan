
import { GoogleGenAI, Type } from "@google/genai";
import type { UserPreferences } from '../types';

// This is the Vercel Serverless Function handler
export default async function handler(req: any, res: any) {
  // 1. Check for POST request
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  // 2. Get the API Key from secure environment variables
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is not set in environment variables.");
    return res.status(500).json({ error: "Server configuration error. API key is missing." });
  }

  try {
    const preferences: UserPreferences = req.body;

    // 3. Define the JSON schema for the AI's response
    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        plan: {
          type: Type.ARRAY,
          description: `A meal plan for the specified number of days: ${preferences.days}.`,
          items: {
            type: Type.OBJECT,
            properties: {
              day: { type: Type.INTEGER, description: "The day number, starting from 1." },
              breakfast: { type: Type.OBJECT, properties: { name: {type: Type.STRING}, description: {type: Type.STRING}, ingredients: {type: Type.ARRAY, items: {type: Type.STRING}}, instructions: {type: Type.STRING}, estimatedCarbs: {type: Type.NUMBER, description: "Estimated grams of carbohydrates."} } },
              lunch: { type: Type.OBJECT, properties: { name: {type: Type.STRING}, description: {type: Type.STRING}, ingredients: {type: Type.ARRAY, items: {type: Type.STRING}}, instructions: {type: Type.STRING}, estimatedCarbs: {type: Type.NUMBER, description: "Estimated grams of carbohydrates."} } },
              dinner: { type: Type.OBJECT, properties: { name: {type: Type.STRING}, description: {type: Type.STRING}, ingredients: {type: Type.ARRAY, items: {type: Type.STRING}}, instructions: {type: Type.STRING}, estimatedCarbs: {type: Type.NUMBER, description: "Estimated grams of carbohydrates."} } },
              snacks: { type: Type.OBJECT, properties: { name: {type: Type.STRING}, description: {type: Type.STRING}, ingredients: {type: Type.ARRAY, items: {type: Type.STRING}}, instructions: {type: Type.STRING}, estimatedCarbs: {type: Type.NUMBER, description: "Estimated grams of carbohydrates."} }, description: "A healthy snack idea." }
            },
          },
        },
      },
    };
    
    // 4. Construct the prompt for the AI
    const prompt = `
      You are a pediatric nutritionist AI specializing in diabetic-friendly meal plans for children.
      Create a meal plan for a child of age ${preferences.age} for ${preferences.days} day(s).
      The child likes to eat: ${preferences.likes}.
      The child dislikes or is allergic to: ${preferences.dislikes}.

      CRITICAL INSTRUCTIONS:
      - All meals must be kid-friendly, delicious, and visually appealing.
      - Prioritize low glycemic index foods.
      - Provide a reasonable and safe estimate for the carbohydrate count in grams for each meal. This is for a child, so portions should be appropriate.
      - Ensure variety across the days.
      - The output MUST strictly conform to the provided JSON schema. Do not include any extra text or markdown formatting.
    `;

    // 5. Initialize the Gemini client and generate content
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const mealPlan = JSON.parse(response.text);

    // 6. Send the successful response back to the frontend
    return res.status(200).json(mealPlan);

  } catch (error) {
    console.error("Error in generate-plan function:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown internal server error occurred.";
    return res.status(500).json({ error: "Failed to generate meal plan.", details: errorMessage });
  }
}
