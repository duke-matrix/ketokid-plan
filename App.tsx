
import React, { useState, useCallback } from 'react';
import { MealPlannerForm } from './components/MealPlannerForm';
import { MealPlanDisplay } from './components/MealPlanDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { WelcomeScreen } from './components/WelcomeScreen';
import { generateMealPlan } from './services/geminiService';
import type { FullMealPlan, UserPreferences } from './types';
import { Logo } from './components/IconComponents';

function App(): React.ReactNode {
  const [mealPlan, setMealPlan] = useState<FullMealPlan | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handlePlanRequest = useCallback(async (preferences: UserPreferences) => {
    setIsLoading(true);
    setError(null);
    setMealPlan(null);
    try {
      const plan = await generateMealPlan(preferences);
      setMealPlan(plan);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-10 border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-3">
              <Logo />
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">KetoKid Plan</h1>
            </div>
            <p className="hidden md:block text-sm text-slate-500">AI-Powered Diabetic Meal Planning for Kids</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 xl:col-span-3">
            <MealPlannerForm onGeneratePlan={handlePlanRequest} isLoading={isLoading} />
          </div>

          <div className="lg:col-span-8 xl:col-span-9">
            <div className="bg-white rounded-2xl shadow-sm p-6 min-h-[400px] flex flex-col justify-center border border-slate-200">
              {isLoading && <LoadingSpinner />}
              {error && <ErrorMessage message={error} />}
              {!isLoading && !error && !mealPlan && <WelcomeScreen />}
              {!isLoading && !error && mealPlan && <MealPlanDisplay mealPlan={mealPlan} />}
            </div>
          </div>
        </div>
      </main>
      
      <footer className="text-center py-6 text-sm text-slate-500">
          <p>KetoKid Plan is an AI assistant and does not provide medical advice. Always consult a healthcare professional for dietary decisions.</p>
          <p>&copy; 2024 KetoKid Plan. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
