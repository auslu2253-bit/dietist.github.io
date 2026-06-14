"use client";

import React from "react";
import { useDiet } from "@/context/DietContext";
import { format, parseISO, isPast, isToday, addDays, subDays } from "date-fns";
import { tr } from "date-fns/locale";
import { Calendar as CalendarIcon, CheckCircle2, AlertCircle, Circle } from "lucide-react";

export default function WeeklyCalendar() {
  const { plan } = useDiet();

  if (!plan) return null;

  // Son 7 günü oluştur (bugün ve önceki 6 gün veya planın başladığı tarihten itibaren)
  const today = new Date();
  const daysToShow = [];
  
  for (let i = 3; i >= -3; i--) { // Show 3 days ago, today, and 3 days ahead for a centered view
    const date = subDays(today, i);
    daysToShow.push(date);
  }

  return (
    <div className="bg-card border border-border p-6 rounded-2xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-foreground flex items-center">
          <CalendarIcon className="w-5 h-5 mr-2 text-primary" />
          Haftalık Görünüm
        </h3>
      </div>

      <div className="flex sm:grid sm:grid-cols-7 gap-2 overflow-x-auto pb-2 -mx-2 px-2 sm:mx-0 sm:px-0 sm:pb-0 hide-scrollbar">
        {daysToShow.map((date, idx) => {
          const dateStr = date.toISOString().split("T")[0];
          const dayPlan = plan.days[dateStr];
          
          let statusColor = "bg-muted text-muted-foreground border-transparent";
          let icon = null;

          if (dayPlan) {
            const total = dayPlan.meals.length;
            const completed = dayPlan.meals.filter((m) => m.isCompleted).length;

            if (total > 0 && completed === total) {
              statusColor = "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
              icon = <CheckCircle2 className="w-4 h-4" />;
            } else if (isPast(date) && !isToday(date) && completed < total) {
              statusColor = "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20";
              icon = <AlertCircle className="w-4 h-4" />;
            } else if (isToday(date)) {
              statusColor = "bg-primary/20 text-primary border-primary shadow-sm";
              icon = <Circle className="w-4 h-4 fill-current animate-pulse" />;
            } else {
              // Gelecek günler
              statusColor = "bg-card text-muted-foreground border-border";
            }
          }

          return (
            <div
              key={idx}
              className={`flex-shrink-0 w-[4.5rem] sm:w-auto flex flex-col items-center justify-center py-3 rounded-xl border ${statusColor} transition-all`}
            >
              <span className="text-xs font-medium mb-1 uppercase">
                {format(date, "EEE", { locale: tr })}
              </span>
              <span className="text-lg font-bold mb-1">
                {format(date, "d")}
              </span>
              {icon && <div className="mt-1">{icon}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
