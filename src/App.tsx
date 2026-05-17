import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { UploadView } from "./components/UploadView";
import { ResultView } from "./components/ResultView";
import { ColorAnalysisResult } from "./types";
import { Loader2, Sparkles } from "lucide-react";

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ColorAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = async (base64Image: string) => {
    setImage(base64Image);
    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64Image }),
      });

      if (!response.ok) {
        throw new Error("분석 중 오류가 발생했습니다.");
      }

      const data = await response.json();
      setAnalysis(data);
    } catch (err: any) {
      setError(err.message || "알 수 없는 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setAnalysis(null);
    setError(null);
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-brand-accent selection:text-white">
      <header className="py-12 px-6 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-brand-accent/60" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent/80">
              Personal Color AI
            </span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-light mb-6 tracking-tight leading-none italic">
            Palette of You
          </h1>
          <p className="text-gray-500 max-w-lg mx-auto text-sm md:text-base font-light">
            당신의 고유한 빛을 찾아보세요. AI가 분석하는 나만의 퍼스널 컬러 컨설팅.
          </p>
        </motion.div>
      </header>

      <main className="max-w-5xl mx-auto px-6">
        <AnimatePresence mode="wait">
          {!image && !loading && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              <UploadView onUpload={handleImageUpload} />
            </motion.div>
          )}

          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 space-y-6"
            >
              <div className="relative">
                <Loader2 className="w-12 h-12 text-brand-accent animate-spin" />
                <motion.div
                  className="absolute inset-0 rounded-full border-t-2 border-brand-accent opacity-20"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                />
              </div>
              <p className="text-brand-accent font-serif italic text-lg animate-pulse">
                이미지 분석 중...
              </p>
            </motion.div>
          )}

          {analysis && !loading && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <ResultView 
                result={analysis} 
                image={image} 
                onReset={handleReset} 
              />
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 p-4 bg-red-50 text-red-600 rounded-2xl text-center text-sm border border-red-100 font-light"
          >
            {error}
            <button 
              onClick={handleReset}
              className="ml-4 underline hover:text-red-700"
            >
              다시 시도하기
            </button>
          </motion.div>
        )}
      </main>

      <footer className="mt-20 py-10 border-t border-brand-ink/5 text-center px-6">
        <p className="text-[10px] text-gray-400 font-medium uppercase tracking-[0.1em]">
          Powered by Gemini AI • Professional Color Consulting Mode
        </p>
      </footer>
    </div>
  );
}
