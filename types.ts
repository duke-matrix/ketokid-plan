
export interface Meal {
  name: string;
  description: string;
  ingredients: string[];
  instructions: string;
  estimatedCarbs: number;
}

export interface DailyPlan {
  day: number;
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snacks: Meal;
}

export interface FullMealPlan {
  plan: DailyPlan[];
}

export interface UserPreferences {
  age: string;
  likes: string;
  dislikes: string;
  days: string;
}
