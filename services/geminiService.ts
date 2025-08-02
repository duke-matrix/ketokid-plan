import type { FullMealPlan, UserPreferences } from '../types';

/**
 * Generates a meal plan by sending user preferences to a secure backend API endpoint.
 * This function is designed to run on the client-side. The corresponding backend endpoint
 * (e.g., /api/generate-plan) is responsible for securely calling the Google Gemini API.
 *
 * @param preferences - The user's preferences for the meal plan.
 * @returns A promise that resolves to the generated FullMealPlan.
 */
export const generateMealPlan = async (preferences: UserPreferences): Promise<FullMealPlan> => {
    try {
        const response = await fetch('/api/generate-plan', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(preferences),
        });

        if (!response.ok) {
            // Try to parse error message from backend, otherwise use a generic one
            const errorData = await response.json().catch(() => null);
            const errorMessage = errorData?.error || `Request failed with status: ${response.status}`;
            throw new Error(errorMessage);
        }

        const parsedPlan: FullMealPlan = await response.json();

        if (!parsedPlan.plan || parsedPlan.plan.length === 0) {
            throw new Error("The AI failed to generate a valid plan structure. Please try again.");
        }

        return parsedPlan;

    } catch (error) {
        console.error("Error generating meal plan:", error);
        if (error instanceof Error) {
            // Re-throw the specific error message for the UI to display
            throw error;
        }
        // Fallback for unknown errors
        throw new Error("An unexpected error occurred while communicating with the server.");
    }
};

// NOTE TO DEVELOPER:
// The code that previously communicated with the GoogleGenAI SDK has been removed from this file.
// You will need to create a backend endpoint (e.g., a serverless function at `/api/generate-plan`)
// that receives the POST request from this service. That backend function will contain the logic
// to initialize the GoogleGenAI client with the secret API_KEY and generate the content.
// This is the standard, secure way to build and deploy applications using secret keys.
