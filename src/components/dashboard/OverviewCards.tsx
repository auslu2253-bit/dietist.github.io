"use client";

import React from "react";
import { CheckCircle2, Droplets, Target, Award } from "lucide-react";
import { useDiet } from "@/context/DietContext";

export default function OverviewCards() {
  const { plan } = useDiet();

  if (!plan) return null;

  const todayStr = new Date().toISOString().split("T")[0];
  const todayPlan = plan.days[todayStr];

  if (!todayPlan) return null;

  const totalTasks = todayPlan.meals.length;
  const completedTasks = todayPlan.meals.filter((m) => m.isCompleted).length;
  const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const waterPercentage = Math.min(100, Math.round((todayPlan.waterConsumed / todayPlan.waterTarget) * 100));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* Günlük İlerleme */}
      <div className="bg-card border border-border p-6 rounded-2xl flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">Günlük İlerleme</p>
          <div className="flex items-baseline space-x-2">
            <h3 className="text-2xl font-bold text-foreground">%{progressPercentage}</h3>
            <span className="text-sm text-muted-foreground">{completedTasks}/{totalTasks} Görev</span>
          </div>
        </div>
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <Target className="w-6 h-6 text-primary" />
        </div>
      </div>

      {/* Su Tüketimi */}
      <div className="bg-card border border-border p-6 rounded-2xl flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">Su Tüketimi</p>
          <div className="flex items-baseline space-x-2">
            <h3 className="text-2xl font-bold text-blue-500">{todayPlan.waterConsumed}ml</h3>
            <span className="text-sm text-muted-foreground">/ {todayPlan.waterTarget}ml</span>
          </div>
        </div>
        <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
          <Droplets className="w-6 h-6 text-blue-500" />
        </div>
      </div>

      {/* Tamamlanan Görevler */}
      <div className="bg-card border border-border p-6 rounded-2xl flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">Bugün Biten</p>
          <div className="flex items-baseline space-x-2">
            <h3 className="text-2xl font-bold text-foreground">{completedTasks}</h3>
            <span className="text-sm text-muted-foreground">Öğün</span>
          </div>
        </div>
        <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6 text-emerald-500" />
        </div>
      </div>

      {/* Streak */}
      <div className="bg-card border border-border p-6 rounded-2xl flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">Bağlılık Serisi</p>
          <div className="flex items-baseline space-x-2">
            <h3 className="text-2xl font-bold text-orange-500">{plan.streak} Gün</h3>
            <span className="text-sm text-muted-foreground">Ateşliyor!</span>
          </div>
        </div>
        <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center">
          <Award className="w-6 h-6 text-orange-500" />
        </div>
      </div>
    </div>
  );
}
