import { ColorAnalysisResult } from "../types";
import { motion } from "motion/react";
import { ArrowLeft, Check, AlertTriangle, Info, Map as MapIcon, Shirt, Palette, Scissors } from "lucide-react";

interface ResultViewProps {
  result: ColorAnalysisResult;
  image: string | null;
  onReset: () => void;
}

export function ResultView({ result, image, onReset }: ResultViewProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-12"
    >
      {/* Top Section: Summary & Photo */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <motion.div variants={itemVariants} className="md:col-span-5 relative group">
          <div className="aspect-[3/4] rounded-[40px] overflow-hidden shadow-2xl relative">
            <img 
              src={image || ""} 
              alt="Analyzed face" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
          </div>
          <button 
            onClick={onReset}
            className="absolute -top-4 -left-4 bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 group"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-brand-accent transition-colors" />
          </button>
        </motion.div>

        <motion.div variants={itemVariants} className="md:col-span-7 flex flex-col justify-center h-full pt-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-accent/10 rounded-full mb-6">
            <div className={`w-2 h-2 rounded-full ${result.tone_direction === 'warm' ? 'bg-orange-400' : result.tone_direction === 'cool' ? 'bg-blue-400' : 'bg-gray-400'}`} />
            <span className="text-[10px] font-bold tracking-widest uppercase text-brand-accent">
              {result.tone_direction === 'warm' ? 'Warm Tone' : result.tone_direction === 'cool' ? 'Cool Tone' : 'Neutral Tone'}
            </span>
          </div>
          
          <h2 className="font-serif text-4xl md:text-6xl font-light mb-4 leading-tight italic">
            Your season is <br />
            <span className="font-semibold not-italic text-brand-accent">{result.season_type}</span>
          </h2>
          <p className="text-xl font-light text-brand-accent/70 font-serif italic mb-8">
            {result.sub_type}
          </p>

          <div className="p-6 bg-white/60 backdrop-blur-md rounded-3xl border border-white shadow-sm">
            <p className="text-gray-600 leading-relaxed font-light italic">
              "{result.summary}"
            </p>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex-1 h-px bg-brand-ink/5" />
            <span className="text-[10px] text-gray-300 font-medium uppercase tracking-widest">
              Confidence Score: {result.confidence}%
            </span>
            <div className="flex-1 h-px bg-brand-ink/5" />
          </div>
        </motion.div>
      </section>

      {/* Analysis Details */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div variants={itemVariants} className="p-8 bg-white/60 rounded-[32px] border border-white shadow-sm space-y-6">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-accent flex items-center gap-2">
            <Palette className="w-4 h-4 opacity-50" />
            Detail Analysis
          </h3>
          <div className="space-y-4">
            {[
              { label: '피부 톤', value: result.analysis.skin_tone },
              { label: '명도', value: result.analysis.brightness },
              { label: '채도', value: result.analysis.saturation },
              { label: '대비감', value: result.analysis.contrast },
              { label: '전체 인상', value: result.analysis.overall_impression }
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{item.label}</span>
                <p className="text-sm text-gray-600 font-light">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="p-8 bg-brand-accent/5 rounded-[32px] border border-brand-accent/5 shadow-sm flex flex-col items-center justify-center text-center">
            <Info className="w-8 h-8 text-brand-accent/30 mb-4" />
            <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-accent mb-4">Style Tip</h3>
            <p className="text-md font-serif italic text-brand-accent/80 leading-relaxed px-4">
              "{result.style_tip}"
            </p>
        </motion.div>
      </section>

      {/* Recommended Colors */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-accent flex items-center gap-2">
            <Check className="w-4 h-4 opacity-50" />
            Recommended Palette
          </h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {result.recommended_colors.map((color, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div 
                className="aspect-square rounded-3xl shadow-sm mb-3 relative overflow-hidden flex items-end p-4 transition-transform duration-500"
                style={{ backgroundColor: color.hex }}
              >
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                <span className="text-[10px] font-bold text-white uppercase tracking-widest drop-shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                  {color.hex}
                </span>
              </div>
              <h4 className="text-xs font-semibold mb-1">{color.name}</h4>
              <p className="text-[10px] text-gray-400 line-clamp-2 leading-tight">{color.reason}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Avoid Colors */}
      <section className="space-y-6">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 opacity-50" />
          Avoid with Caution
        </h3>
        <div className="flex flex-wrap gap-4">
          {result.avoid_colors.map((color, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="flex items-center gap-3 p-2 pr-4 bg-white/60 rounded-full border border-white shadow-sm"
            >
              <div className="w-8 h-8 rounded-full shadow-sm" style={{ backgroundColor: color.hex }} />
              <div className="flex flex-col">
                <span className="text-[10px] font-semibold">{color.name}</span>
                <span className="text-[9px] text-gray-400 line-clamp-1">{color.reason}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recommendations Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div variants={itemVariants} className="p-8 bg-white/60 rounded-[32px] border border-white shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-accent mb-6 flex items-center gap-2">
            <Palette className="w-4 h-4 opacity-50" />
            Makeup
          </h3>
          <div className="space-y-6">
            <div>
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest block mb-2">Lip</span>
              <div className="flex flex-wrap gap-2 text-xs font-light">
                {result.makeup_recommendations.lip.map((item, i) => <span key={i} className="px-3 py-1 bg-brand-accent/5 rounded-full">{item}</span>)}
              </div>
            </div>
            <div>
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest block mb-2">Blush</span>
              <div className="flex flex-wrap gap-2 text-xs font-light">
                {result.makeup_recommendations.blush.map((item, i) => <span key={i} className="px-3 py-1 bg-brand-accent/5 rounded-full">{item}</span>)}
              </div>
            </div>
            <div>
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest block mb-2">Eyeshadow</span>
              <div className="flex flex-wrap gap-2 text-xs font-light">
                {result.makeup_recommendations.eyeshadow.map((item, i) => <span key={i} className="px-3 py-1 bg-brand-accent/5 rounded-full">{item}</span>)}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="p-8 bg-white/60 rounded-[32px] border border-white shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-accent mb-6 flex items-center gap-2">
            <Scissors className="w-4 h-4 opacity-50" />
            Hair
          </h3>
          <div className="flex flex-col gap-3 text-xs font-light">
            {result.hair_recommendations.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-accent/20" />
                {item}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="p-8 bg-white/60 rounded-[32px] border border-white shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-accent mb-6 flex items-center gap-2">
            <Shirt className="w-4 h-4 opacity-50" />
            Fashion
          </h3>
          <div className="flex flex-col gap-3 text-xs font-light">
            {result.fashion_recommendations.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-accent/20" />
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Footer Notes */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-6 p-6 border-t border-brand-ink/5">
        <div className="flex-1 text-[10px] text-gray-400 leading-relaxed italic">
          <span className="font-bold uppercase not-italic block mb-1">Disclaimer</span>
          {result.disclaimer}
        </div>
        <div className="flex-1 text-[10px] text-gray-400 leading-relaxed italic">
          <span className="font-bold uppercase not-italic block mb-1">Quality Note</span>
          {result.photo_quality_note}
        </div>
      </motion.div>

      <div className="flex justify-center pt-8">
        <button 
          onClick={onReset}
          className="px-12 py-4 rounded-full border border-brand-accent/20 bg-white/50 text-brand-accent text-xs font-bold uppercase tracking-widest hover:bg-brand-accent hover:text-white transition-all duration-300 shadow-sm"
        >
          다른 사진 분석하기
        </button>
      </div>
    </motion.div>
  );
}
