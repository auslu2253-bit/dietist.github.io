"use client";

import React, { useState } from "react";
import { MealTask } from "@/context/DietContext";
import { X, ChefHat, Info, ClipboardList } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface TaskDetailsModalProps {
  meal: MealTask | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function TaskDetailsModal({ meal, isOpen, onClose }: TaskDetailsModalProps) {
  if (!isOpen || !meal) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-card border border-border rounded-3xl shadow-xl overflow-hidden z-10"
        >
          {/* Header */}
          <div className="p-6 border-b border-border flex justify-between items-center bg-muted/30">
            <div>
              <p className="text-sm font-medium text-primary mb-1">{meal.time}</p>
              <h3 className="text-2xl font-bold text-foreground">{meal.title}</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-foreground"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">
            {/* Malzemeler */}
            {meal.ingredients && meal.ingredients.length > 0 && (
              <div>
                <h4 className="flex items-center text-lg font-bold text-foreground mb-3">
                  <ClipboardList className="w-5 h-5 mr-2 text-primary" />
                  Malzemeler
                </h4>
                <ul className="space-y-2">
                  {meal.ingredients.map((item, index) => (
                    <li key={index} className="flex items-start text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Hazırlanış */}
            {meal.preparationSteps && meal.preparationSteps.length > 0 && (
              <div>
                <h4 className="flex items-center text-lg font-bold text-foreground mb-3">
                  <ChefHat className="w-5 h-5 mr-2 text-primary" />
                  Hazırlanış Adımları
                </h4>
                <ol className="space-y-3">
                  {meal.preparationSteps.map((step, index) => (
                    <li key={index} className="flex items-start text-muted-foreground">
                      <span className="font-bold text-primary mr-3">{index + 1}.</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Notlar */}
            {meal.notes && (
              <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl">
                <h4 className="flex items-center text-md font-bold text-primary mb-2">
                  <Info className="w-5 h-5 mr-2" />
                  Ek Notlar
                </h4>
                <p className="text-muted-foreground text-sm">{meal.notes}</p>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-border bg-muted/30">
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-secondary hover:bg-secondary/80 text-secondary-foreground font-medium transition-colors"
            >
              Kapat
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
