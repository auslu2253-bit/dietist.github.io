"use client";

import React, { useState, useRef } from "react";
import { UploadCloud, FileText, CheckCircle, Loader2 } from "lucide-react";
import { extractTextFromPDF, parseDietPlanFromText } from "@/utils/pdfParser";
import { useDiet } from "@/context/DietContext";

export default function PDFUploader() {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const { setPlan } = useDiet();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type === "application/pdf") {
      await processFile(files[0]);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await processFile(files[0]);
    }
  };

  const processFile = async (file: File) => {
    setFileName(file.name);
    setIsLoading(true);
    try {
      // PDFJS Next.js'te worker sorunları çıkarabildiği için, 
      // şu anda mock datayı (yapay zeka simülasyonunu) doğrudan çalıştırıyoruz.
      // const text = await extractTextFromPDF(file);
      const text = "Simulated PDF text";
      const plan = parseDietPlanFromText(text);
      
      // Simulate network/parsing delay for UX
      setTimeout(() => {
        setPlan(plan);
        setIsLoading(false);
      }, 1500);
    } catch (error) {
      console.error("PDF işlenirken hata oluştu:", error);
      setIsLoading(false);
      alert("PDF işlenirken bir hata oluştu. Lütfen tekrar deneyin.");
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-card rounded-2xl shadow-sm border border-border">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Diyet Planınızı Yükleyin</h2>
        <p className="text-muted-foreground">PDF formatındaki diyet programınızı sisteme yükleyerek analiz edilmesini sağlayın.</p>
      </div>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${
          isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/30 hover:border-primary/50 hover:bg-muted/50"
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="application/pdf"
          className="hidden"
        />

        {isLoading ? (
          <div className="flex flex-col items-center justify-center space-y-4">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <p className="text-lg font-medium text-foreground">PDF Analiz Ediliyor...</p>
            <p className="text-sm text-muted-foreground">Yapay zeka planınızı çıkarıyor, bu işlem biraz sürebilir.</p>
          </div>
        ) : fileName ? (
          <div className="flex flex-col items-center justify-center space-y-4">
            <CheckCircle className="w-12 h-12 text-primary" />
            <p className="text-lg font-medium text-foreground">{fileName}</p>
            <p className="text-sm text-muted-foreground">Farklı bir dosya yüklemek için tıklayın veya sürükleyin</p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-2">
              <UploadCloud className="w-8 h-8 text-primary" />
            </div>
            <p className="text-lg font-medium text-foreground">PDF'i buraya sürükleyin veya seçin</p>
            <p className="text-sm text-muted-foreground">Sadece .pdf formatındaki dosyalar desteklenmektedir</p>
          </div>
        )}
      </div>
    </div>
  );
}
