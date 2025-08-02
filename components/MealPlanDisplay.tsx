
import React from 'react';
import type { FullMealPlan, Meal } from '../types';
import { BreakfastIcon, LunchIcon, DinnerIcon, SnackIcon } from './IconComponents';

interface MealCardProps {
  meal: Meal;
  title: string;
  icon: React.ReactNode;
  color: string;
}

const MealCard: React.FC<MealCardProps> = ({ meal, title, icon, color }) => (
  <div className="bg-slate-50/70 rounded-xl p-5 border border-slate-200 transform hover:scale-[1.02] hover:shadow-lg transition-all duration-300">
    <div className={`flex items-center mb-3`}>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${color}`}>
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-slate-800 text-lg">{title}</h4>
        <p className="font-semibold text-slate-600">{meal.name}</p>
      </div>
      <div className="ml-auto text-right">
        <div className="font-bold text-slate-800">{meal.estimatedCarbs}g</div>
        <div className="text-xs text-slate-500">Est. Carbs</div>
      </div>
    </div>
    <p className="text-slate-600 text-sm mb-4">{meal.description}</p>
    <details className="text-sm">
      <summary className="font-semibold cursor-pointer text-slate-600 hover:text-slate-900">Ingredients & Instructions</summary>
      <div className="mt-2 pl-2 border-l-2 border-slate-200">
        <h5 className="font-semibold mt-2 text-slate-700">Ingredients:</h5>
        <ul className="list-disc list-inside text-slate-600 mt-1 space-y-1">
          {meal.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
        </ul>
        <h5 className="font-semibold mt-3 text-slate-700">Instructions:</h5>
        <p className="text-slate-600 mt-1">{meal.instructions}</p>
      </div>
    </details>
  </div>
);


interface MealPlanDisplayProps {
  mealPlan: FullMealPlan;
}

export const MealPlanDisplay: React.FC<MealPlanDisplayProps> = ({ mealPlan }) => {
  return (
    <div className="space-y-10 animate-fade-in">
      {mealPlan.plan.map((dailyPlan) => (
        <div key={dailyPlan.day}>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">Day {dailyPlan.day}</h2>
          <div className="h-1 w-20 bg-cyan-500 rounded-full mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <MealCard meal={dailyPlan.breakfast} title="Breakfast" icon={<BreakfastIcon />} color="bg-amber-100 text-amber-700" />
            <MealCard meal={dailyPlan.lunch} title="Lunch" icon={<LunchIcon />} color="bg-sky-100 text-sky-700" />
            <MealCard meal={dailyPlan.dinner} title="Dinner" icon={<DinnerIcon />} color="bg-violet-100 text-violet-700" />
            <MealCard meal={dailyPlan.snacks} title="Snack" icon={<SnackIcon />} color="bg-green-100 text-green-700" />
          </div>
        </div>
      ))}
    </div>
  );
};
