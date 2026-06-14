"use client";

import React, { useState, useEffect } from "react";
import { useDiet, MealTask } from "@/context/DietContext";
import { Clock, Play, RotateCcw, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CurrentTask() {
  const { plan, updateMealCompletion } = useDiet();
  const [currentMeal, setCurrentMeal] = useState<MealTask | null>(null);
  const [nextMeal, setNextMeal] = useState<MealTask | null>(null);

  useEffect(() => {
    if (!plan) return;

    const todayStr = new Date().toISOString().split("T")[0];
    const todayPlan = plan.days[todayStr];
    if (!todayPlan) return;

    // A very simple logic to find current and next meal based on current time
    // For demo purposes, we just find the first uncompleted meal or the one closest to now.
    
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    let foundCurrent = null;
    let foundNext = null;

    for (let i = 0; i < todayPlan.meals.length; i++) {
      const meal = todayPlan.meals[i];
      if (!meal.isCompleted) {
        foundCurrent = meal;
        if (i + 1 < todayPlan.meals.length) {
          foundNext = todayPlan.meals[i + 1];
        }
        break;
      }
    }

    setCurrentMeal(foundCurrent);
    setNextMeal(foundNext);
  }, [plan]);

  if (!plan || !currentMeal) {
    return (
      <div className="bg-card border border-border p-6 rounded-2xl flex flex-col items-center justify-center py-12">
        <Check className="w-16 h-16 text-emerald-500 mb-4" />
        <h3 className="text-xl font-bold text-foreground">Harika İş Çıkardınız!</h3>
        <p className="text-muted-foreground">Bugünün tüm görevlerini tamamladınız.</p>
      </div>
    );
  }

  const todayStr = new Date().toISOString().split("T")[0];

  const handleComplete = () => {
    updateMealCompletion(todayStr, currentMeal.id, true);
  };

  return (
    <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 p-6 sm:p-8 rounded-3xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 opacity-10">
        <Clock className="w-32 h-32 text-primary" />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="inline-flex items-center space-x-2 bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <span>Şu Anki Görev</span>
          </div>

          <h2 className="text-3xl font-bold text-foreground mb-2">{currentMeal.title} Zamanı</h2>
          <div className="flex items-center space-x-4 text-muted-foreground mb-4">
            <span className="flex items-center"><Clock className="w-4 h-4 mr-1"/> {currentMeal.time}</span>
            <span>•</span>
            <span>{currentMeal.type}</span>
          </div>

          <p className="text-foreground/80 max-w-lg mb-6">
            {currentMeal.notes || "Zamanı geldi! Lütfen öğününüzü plana uygun şekilde hazırlayıp tüketin."}
          </p>

          <div className="flex flex-wrap gap-3 mt-2">
            <button
              onClick={handleComplete}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-xl font-medium flex items-center justify-center transition-colors flex-1 sm:flex-none"
            >
              <Check className="w-5 h-5 mr-2" />
              Görev Tamamlandı
            </button>
            <button className="bg-secondary hover:bg-secondary/80 text-secondary-foreground px-4 py-3 rounded-xl font-medium flex items-center justify-center transition-colors flex-1 sm:flex-none">
              Detayları Gör
            </button>
          </div>
        </div>

        {nextMeal && (
          <div className="bg-card border border-border p-4 rounded-xl min-w-[200px]">
            <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">Sonraki Görev</p>
            <p className="font-bold text-foreground">{nextMeal.title}</p>
            <p className="text-sm text-muted-foreground">{nextMeal.time}</p>
          </div>
        )}
      </div>
    </div>
  );
}
