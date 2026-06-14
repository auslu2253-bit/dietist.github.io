"use client";

import React, { useState } from "react";
import { useDiet } from "@/context/DietContext";
import { Droplets, Plus } from "lucide-react";
import { motion } from "framer-motion";

export default function WaterTracker() {
  const { plan, addWater } = useDiet();
  const [customAmount, setCustomAmount] = useState<string>("");

  if (!plan) return null;

  const todayStr = new Date().toISOString().split("T")[0];
  const todayPlan = plan.days[todayStr];

  if (!todayPlan) return null;

  const percentage = Math.min(100, Math.round((todayPlan.waterConsumed / todayPlan.waterTarget) * 100));

  const handleAdd = (amount: number) => {
    addWater(todayStr, amount);
  };

  const handleCustomAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseInt(customAmount);
    if (!isNaN(amount) && amount > 0) {
      handleAdd(amount);
      setCustomAmount("");
    }
  };

  return (
    <div className="bg-card border border-border p-6 sm:p-8 rounded-2xl relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -bottom-10 -right-10 opacity-5">
        <Droplets className="w-64 h-64 text-blue-500" />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row gap-8">
        {/* Visual Tracker */}
        <div className="flex-shrink-0 flex flex-col items-center justify-center space-y-4">
          <div className="relative w-40 h-40 rounded-full border-4 border-blue-500/20 bg-card overflow-hidden shadow-inner flex items-center justify-center">
            {/* Water Fill Animation */}
            <motion.div
              className="absolute bottom-0 w-full bg-blue-500/80"
              initial={{ height: 0 }}
              animate={{ height: `${percentage}%` }}
              transition={{ duration: 1, ease: "easeInOut" }}
              style={{
                borderRadius: percentage >= 100 ? "0" : "40% 40% 0 0",
              }}
            >
              {/* Waves (simple CSS wave effect via styling or just a curved border) */}
            </motion.div>
            
            {/* Text over water */}
            <div className="relative z-10 text-center mix-blend-difference text-white">
              <span className="text-3xl font-bold">{percentage}%</span>
            </div>
          </div>
          <div className="text-center">
            <p className="font-bold text-foreground text-xl">{todayPlan.waterConsumed} ml</p>
            <p className="text-sm text-muted-foreground">Hedef: {todayPlan.waterTarget} ml</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex-1 flex flex-col justify-center">
          <h3 className="text-xl font-bold text-foreground mb-2 flex items-center">
            <Droplets className="w-5 h-5 mr-2 text-blue-500" />
            Su Tüketimi
          </h3>
          <p className="text-muted-foreground mb-6">
            Günlük 4 litre hedefinize ulaşmak için su içtikçe kaydedin.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <button
              onClick={() => handleAdd(250)}
              className="flex flex-col items-center justify-center p-3 rounded-xl border border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 text-blue-600 dark:text-blue-400 transition-colors"
            >
              <span className="text-sm font-bold">+250</span>
              <span className="text-xs opacity-75">ml (1 Bardak)</span>
            </button>
            <button
              onClick={() => handleAdd(500)}
              className="flex flex-col items-center justify-center p-3 rounded-xl border border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 text-blue-600 dark:text-blue-400 transition-colors"
            >
              <span className="text-sm font-bold">+500</span>
              <span className="text-xs opacity-75">ml (Şişe)</span>
            </button>
            <button
              onClick={() => handleAdd(1000)}
              className="flex flex-col items-center justify-center p-3 rounded-xl border border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 text-blue-600 dark:text-blue-400 transition-colors"
            >
              <span className="text-sm font-bold">+1L</span>
              <span className="text-xs opacity-75">ml (Büyük Şişe)</span>
            </button>
          </div>

          <form onSubmit={handleCustomAdd} className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="number"
                min="1"
                placeholder="Özel miktar (ml)"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="w-full pl-4 pr-12 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-foreground"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium">ml</span>
            </div>
            <button
              type="submit"
              disabled={!customAmount}
              className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/50 text-white px-4 py-3 rounded-xl flex items-center justify-center transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
