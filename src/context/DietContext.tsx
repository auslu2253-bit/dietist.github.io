"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export type MealTask = {
  id: string;
  time: string; // HH:mm format
  title: string;
  type: "Kahvaltı" | "Öğle Yemeği" | "Akşam Yemeği" | "Ara Öğün" | "Diğer";
  ingredients?: string[];
  preparationSteps?: string[];
  notes?: string;
  isCompleted: boolean;
};

export type DayPlan = {
  date: string; // YYYY-MM-DD
  meals: MealTask[];
  waterTarget: number; // in ml
  waterConsumed: number; // in ml
};

export type DietPlan = {
  id: string;
  startDate: string;
  days: Record<string, DayPlan>; // mapping YYYY-MM-DD to DayPlan
  streak: number;
};

interface DietContextType {
  plan: DietPlan | null;
  setPlan: (plan: DietPlan | null) => void;
  updateMealCompletion: (date: string, mealId: string, isCompleted: boolean) => void;
  addWater: (date: string, amount: number) => void;
  isLoaded: boolean;
}

const DietContext = createContext<DietContextType | undefined>(undefined);

export function DietProvider({ children }: { children: React.ReactNode }) {
  const [plan, setPlan] = useLocalStorage<DietPlan | null>("diet-plan", null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const updateMealCompletion = (date: string, mealId: string, isCompleted: boolean) => {
    setPlan((prev) => {
      if (!prev) return prev;
      const dayPlan = prev.days[date];
      if (!dayPlan) return prev;

      const updatedMeals = dayPlan.meals.map((meal) =>
        meal.id === mealId ? { ...meal, isCompleted } : meal
      );

      return {
        ...prev,
        days: {
          ...prev.days,
          [date]: { ...dayPlan, meals: updatedMeals },
        },
      };
    });
  };

  const addWater = (date: string, amount: number) => {
    setPlan((prev) => {
      if (!prev) return prev;
      const dayPlan = prev.days[date];
      if (!dayPlan) return prev;

      return {
        ...prev,
        days: {
          ...prev.days,
          [date]: { ...dayPlan, waterConsumed: dayPlan.waterConsumed + amount },
        },
      };
    });
  };

  return (
    <DietContext.Provider value={{ plan, setPlan, updateMealCompletion, addWater, isLoaded }}>
      {children}
    </DietContext.Provider>
  );
}

export function useDiet() {
  const context = useContext(DietContext);
  if (context === undefined) {
    throw new Error("useDiet must be used within a DietProvider");
  }
  return context;
}
