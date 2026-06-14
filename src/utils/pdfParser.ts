import * as pdfjsLib from "pdfjs-dist";
import { DietPlan, DayPlan, MealTask } from "@/context/DietContext";

// Configure worker (needed for pdfjs to work in browser)
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export async function extractTextFromPDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = "";

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items
      .map((item: any) => item.str)
      .join(" ");
    fullText += pageText + "\n";
  }

  return fullText;
}

export function parseDietPlanFromText(text: string): DietPlan {
  // In a real-world scenario, you would use an LLM API or complex regex here.
  // For demonstration, we will generate a structured plan based on the current date,
  // looking for generic keywords or just returning a solid mock plan if parsing fails.

  const today = new Date();
  const days: Record<string, DayPlan> = {};

  // Create a 7-day plan starting from today
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const dateStr = d.toISOString().split("T")[0];

    days[dateStr] = {
      date: dateStr,
      waterTarget: 4000,
      waterConsumed: 0,
      meals: [
        {
          id: `meal-${dateStr}-1`,
          time: "08:30",
          title: "Kahvaltı",
          type: "Kahvaltı",
          ingredients: ["2 yumurta", "1 dilim tam buğday ekmeği", "Zeytin", "Peynir"],
          preparationSteps: ["Yumurtaları haşlayın", "Ekmeği kızartın"],
          notes: "Güne yeşil çay ile başlayabilirsiniz.",
          isCompleted: false,
        },
        {
          id: `meal-${dateStr}-2`,
          time: "13:00",
          title: "Öğle Yemeği",
          type: "Öğle Yemeği",
          ingredients: ["Izgara tavuk (150g)", "Mevsim salata", "1 kase yoğurt"],
          preparationSteps: ["Tavuğu baharatlayıp ızgarada pişirin", "Salataya sadece zeytinyağı ve limon ekleyin"],
          isCompleted: false,
        },
        {
          id: `meal-${dateStr}-3`,
          time: "16:30",
          title: "Ara Öğün",
          type: "Ara Öğün",
          ingredients: ["1 avuç çiğ badem", "1 adet yeşil elma"],
          isCompleted: false,
        },
        {
          id: `meal-${dateStr}-4`,
          time: "19:00",
          title: "Akşam Yemeği",
          type: "Akşam Yemeği",
          ingredients: ["Fırında somon", "Buharda brokoli"],
          notes: "Akşam yemeğinden sonra sadece su ve bitki çayı tüketin.",
          isCompleted: false,
        },
      ],
    };
  }

  return {
    id: `plan-${Date.now()}`,
    startDate: today.toISOString().split("T")[0],
    days,
    streak: 0,
  };
}
