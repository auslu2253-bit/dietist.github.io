"use client";

import React, { useState } from "react";
import { useDiet, MealTask } from "@/context/DietContext";
import { Check, Info, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";
import TaskDetailsModal from "./TaskDetailsModal";

export default function Timeline() {
  const { plan, updateMealCompletion } = useDiet();
  const [selectedMeal, setSelectedMeal] = useState<MealTask | null>(null);

  if (!plan) return null;

  const todayStr = new Date().toISOString().split("T")[0];
  const todayPlan = plan.days[todayStr];

  if (!todayPlan) return null;

  const handleToggle = (mealId: string, currentStatus: boolean) => {
    updateMealCompletion(todayStr, mealId, !currentStatus);
  };

  return (
    <div className="bg-card border border-border rounded-2xl p-6 sm:p-8">
      <h3 className="text-xl font-bold text-foreground mb-8">Bugünün Programı</h3>
      
      <div className="relative border-l-2 border-muted pl-6 ml-4 space-y-10">
        {todayPlan.meals.map((meal, index) => {
          const isCompleted = meal.isCompleted;

          return (
            <div key={meal.id} className="relative">
              {/* Timeline Dot */}
              <div
                className={`absolute -left-[35px] w-6 h-6 rounded-full border-4 flex items-center justify-center transition-colors duration-300 ${
                  isCompleted ? "bg-primary border-primary" : "bg-card border-muted-foreground/30"
                }`}
              >
                {isCompleted && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    <Check className="w-3 h-3 text-primary-foreground stroke-[3]" />
                  </motion.div>
                )}
              </div>

              <div className={`p-4 rounded-2xl border transition-all duration-300 ${
                isCompleted 
                  ? "bg-primary/5 border-primary/20 opacity-75" 
                  : "bg-card border-border hover:border-primary/50 shadow-sm"
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center space-x-3 mb-1">
                      <span className={`text-sm font-bold ${isCompleted ? "text-primary" : "text-muted-foreground"}`}>
                        {meal.time}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
                        {meal.type}
                      </span>
                    </div>
                    <h4 className={`text-lg font-bold ${isCompleted ? "text-foreground line-through decoration-primary/50" : "text-foreground"}`}>
                      {meal.title}
                    </h4>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mt-3 sm:mt-0">
                    <button
                      onClick={() => setSelectedMeal(meal)}
                      className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full transition-colors tooltip-trigger"
                      title="Detayları Gör"
                    >
                      <Info className="w-5 h-5" />
                    </button>
                    
                    {isCompleted ? (
                      <button
                        onClick={() => handleToggle(meal.id, isCompleted)}
                        className="flex items-center px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded-xl transition-colors"
                      >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Geri Al
                      </button>
                    ) : (
                      <button
                        onClick={() => handleToggle(meal.id, isCompleted)}
                        className="flex items-center px-4 py-2 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl transition-colors"
                      >
                        <Check className="w-4 h-4 mr-2" />
                        Tamamla
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <TaskDetailsModal
        meal={selectedMeal}
        isOpen={!!selectedMeal}
        onClose={() => setSelectedMeal(null)}
      />
    </div>
  );
}
