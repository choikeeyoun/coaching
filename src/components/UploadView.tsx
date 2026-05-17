import React, { useCallback, useState } from "react";
import { Upload, Image as ImageIcon, X } from "lucide-react";
import { motion } from "motion/react";

interface UploadViewProps {
  onUpload: (base64: string) => void;
}

export function UploadView({ onUpload }: UploadViewProps) {
  const [isDragging, setIsDragging] = useState(false);

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("이미지 파일을 업로드해주세요.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      onUpload(base64);
    };
    reader.readAsDataURL(file);
  };

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, []);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div className="flex flex-col items-center">
      <div
        className={`w-full max-w-2xl aspect-[4/3] rounded-[40px] border-2 border-dashed flex flex-col items-center justify-center transition-all duration-500 cursor-pointer group relative overflow-hidden bg-white/40 backdrop-blur-sm
          ${isDragging ? "border-brand-accent bg-brand-accent/5 scale-[1.02]" : "border-brand-ink/10 hover:border-brand-accent/30 hover:bg-white/60"}`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => document.getElementById("fileInput")?.click()}
      >
        <input
          id="fileInput"
          type="file"
          className="hidden"
          accept="image/*"
          onChange={onFileChange}
        />

        <div className="relative z-10 flex flex-col items-center p-8">
          <div className="mb-6 p-6 rounded-full bg-brand-accent/5 group-hover:scale-110 transition-transform duration-500">
            <Upload className="w-10 h-10 text-brand-accent/60" />
          </div>
          <h3 className="text-xl font-light mb-2">분석할 사진을 업로드하세요</h3>
          <p className="text-sm text-gray-400 font-light text-center px-12">
            얼굴이 잘 보이고 조명이 자연스러운 사진일수록 <br />
            정확한 결과가 나옵니다.
          </p>
          
          <div className="mt-8 px-6 py-2 rounded-full border border-brand-accent/20 bg-white/50 text-brand-accent text-xs font-medium uppercase tracking-widest hover:bg-brand-accent hover:text-white transition-all duration-300">
            파일 선택하기
          </div>
        </div>

        <div className="absolute bottom-6 right-6">
          <ImageIcon className="w-24 h-24 text-brand-accent/5 -rotate-12" />
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        {[
          { title: "자연스러운 채광", desc: "그늘진 실내 창가에서의 촬영이 가장 정확합니다." },
          { title: "민낯 권장", desc: "메이크업은 피부 본연의 색을 가릴 수 있습니다." },
          { title: "단색 배경", desc: "깔끔한 배경에서 촬영한 사진이 분석에 도움이 됩니다." }
        ].map((tip, i) => (
          <div key={i} className="text-center p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-2 text-brand-accent/70">{tip.title}</h4>
            <p className="text-xs text-gray-400 font-light leading-relaxed">{tip.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
