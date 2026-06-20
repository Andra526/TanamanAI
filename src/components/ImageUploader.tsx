import { useCallback, useRef, useState } from 'react';

interface ImageUploaderProps {
  onImageSelected: (file: File, previewUrl: string) => void;
}

export default function ImageUploader({ onImageSelected }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File | undefined) => {
      if (!file) return;
      if (!file.type.startsWith('image/')) return;
      const previewUrl = URL.createObjectURL(file);
      onImageSelected(file, previewUrl);
    },
    [onImageSelected]
  );

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFile(e.dataTransfer.files[0]);
      }}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
      }}
      className={`group relative flex flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed px-8 py-16 text-center transition-all duration-300 cursor-pointer
        ${
          isDragging
            ? 'border-forest-500 bg-forest-50 scale-[1.01]'
            : 'border-forest-200 bg-white/60 hover:border-forest-400 hover:bg-forest-50/60'
        }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-700 text-cream-50 shadow-soft transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 16V4M12 4L7 9M12 4l5 5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div>
        <p className="font-display text-xl text-forest-800">
          Seret foto ruangan Anda ke sini
        </p>
        <p className="mt-1 text-sm text-charcoal-800/60">
          atau klik untuk memilih file — JPG, PNG, hingga 10MB
        </p>
      </div>

      <span className="mt-2 inline-flex items-center gap-2 rounded-full bg-cream-200 px-4 py-1.5 text-xs font-medium text-forest-700">
        Foto akan dianalisis langsung di perangkat Anda
      </span>
    </div>
  );
}
