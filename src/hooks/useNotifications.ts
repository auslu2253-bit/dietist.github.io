"use client";

import { useEffect, useRef } from "react";
import { useDiet } from "@/context/DietContext";

export function useNotifications() {
  const { plan } = useDiet();
  const notifiedMeals = useRef<Set<string>>(new Set());

  useEffect(() => {
    // Bildirim izni iste
    if (typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "default") {
        Notification.requestPermission();
      }
    }
  }, []);

  useEffect(() => {
    if (!plan) return;

    const interval = setInterval(() => {
      const todayStr = new Date().toISOString().split("T")[0];
      const todayPlan = plan.days[todayStr];
      if (!todayPlan) return;

      const now = new Date();
      const currentHours = now.getHours().toString().padStart(2, "0");
      const currentMinutes = now.getMinutes().toString().padStart(2, "0");
      const currentTime = `${currentHours}:${currentMinutes}`;

      todayPlan.meals.forEach((meal) => {
        // Eğer görev tamamlanmadıysa ve tam zamanıysa
        if (!meal.isCompleted && meal.time === currentTime && !notifiedMeals.current.has(meal.id)) {
          // Bildirim gönderildi olarak işaretle (aynı dakikada tekrar etmemesi için)
          notifiedMeals.current.add(meal.id);

          const message = `Zamanı geldi: ${meal.title}!`;
          
          // 1. Tarayıcı Bildirimi
          if ("Notification" in window && Notification.permission === "granted") {
            new Notification("Diyet Takip Asistanı", {
              body: message,
              icon: "/favicon.ico", // Ensure you have an icon
            });
          }

          // 2. Sesli Bildirim (Speech Synthesis API)
          if ("speechSynthesis" in window) {
            const utterance = new SpeechSynthesisUtterance(message);
            utterance.lang = "tr-TR"; // Türkçe konuşma
            window.speechSynthesis.speak(utterance);
          }
        }
      });
    }, 60000); // Her dakikada bir kontrol et

    return () => clearInterval(interval);
  }, [plan]);

  return null; // This hook doesn't render anything
}
