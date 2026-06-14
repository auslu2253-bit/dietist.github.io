"use client";

import React from "react";
import { useDiet } from "@/context/DietContext";
import PDFUploader from "@/components/pdf/PDFUploader";
import OverviewCards from "@/components/dashboard/OverviewCards";
import CurrentTask from "@/components/dashboard/CurrentTask";
import Timeline from "@/components/daily/Timeline";
import WaterTracker from "@/components/water/WaterTracker";
import WeeklyCalendar from "@/components/calendar/WeeklyCalendar";
import { useNotifications } from "@/hooks/useNotifications";
import { Leaf } from "lucide-react";

export default function Home() {
  const { plan, isLoaded } = useDiet();
  useNotifications(); // Initialize background notification tracker

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Leaf className="w-12 h-12 text-primary animate-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-40 w-full backdrop-blur-lg bg-background/80 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Diyet Asistanı</h1>
          </div>
          {plan && (
            <button
              onClick={() => {
                if (window.confirm("Mevcut planı silip yeni bir PDF yüklemek istediğinize emin misiniz?")) {
                  localStorage.removeItem("diet-plan");
                  window.location.reload();
                }
              }}
              className="text-sm font-medium text-muted-foreground hover:text-destructive transition-colors"
            >
              Yeni Plan Yükle
            </button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-8">
        {!plan ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <PDFUploader />
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in duration-500">
            <OverviewCards />
            
            <CurrentTask />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <Timeline />
              </div>
              <div className="space-y-8">
                <WaterTracker />
                <WeeklyCalendar />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
