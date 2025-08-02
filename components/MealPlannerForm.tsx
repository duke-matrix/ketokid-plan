
import React, { useState } from 'react';
import type { UserPreferences } from '../types';
import { SparklesIcon } from './IconComponents';

interface MealPlannerFormProps {
  onGeneratePlan: (preferences: UserPreferences) => void;
  isLoading: boolean;
}

export const MealPlannerForm: React.FC<MealPlannerFormProps> = ({ onGeneratePlan, isLoading }) => {
  const [age, setAge] = useState('8');
  const [likes, setLikes] = useState('Chicken nuggets, apples, yogurt, carrots');
  const [dislikes, setDislikes] = useState('Spicy food, mushrooms');
  const [days, setDays] = useState('3');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    onGeneratePlan({ age, likes, dislikes, days });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
      <h2 className="text-xl font-bold text-slate-900 mb-4">Create a Meal Plan</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="age" className="block text-sm font-medium text-slate-700 mb-1">
            Child's Age
          </label>
          <input
            type="number"
            id="age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
            min="1"
            max="18"
            required
          />
        </div>

        <div>
          <label htmlFor="likes" className="block text-sm font-medium text-slate-700 mb-1">
            Food Likes
          </label>
          <textarea
            id="likes"
            value={likes}
            onChange={(e) => setLikes(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
            placeholder="e.g., Pasta, bananas, cheese"
            required
          />
        </div>

        <div>
          <label htmlFor="dislikes" className="block text-sm font-medium text-slate-700 mb-1">
            Dislikes & Allergies
          </label>
          <textarea
            id="dislikes"
            value={dislikes}
            onChange={(e) => setDislikes(e.target.value)}
            rows={2}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
            placeholder="e.g., Nuts, fish, broccoli"
            required
          />
        </div>
        
        <div>
          <label htmlFor="days" className="block text-sm font-medium text-slate-700 mb-1">
            Number of Days (1-7)
          </label>
          <input
            type="number"
            id="days"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
            min="1"
            max="7"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition-all duration-300 ease-in-out disabled:bg-slate-400 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            'Generating...'
          ) : (
            <>
              <SparklesIcon />
              Generate Plan
            </>
          )}
        </button>
      </form>
    </div>
  );
};
