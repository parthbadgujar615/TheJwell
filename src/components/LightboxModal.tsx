import { useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';

export interface LightboxItem {
  title: string;
  tag: string;
  image: string;
  description: string;
  meta?: string;
}

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0d061c]/80 p-4 backdrop-blur-xl sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-vault-enter relative grid w-full max-w-4xl overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[#170b30] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)] md:grid-cols-12"
      >
        <button
          onClick={onClose}
          aria-label="Close preview"
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:scale-105 hover:bg-white/25"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[4/5] bg-[#120826] md:col-span-7 md:aspect-auto md:min-h-[480px]">
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#170b30]/80 via-transparent to-transparent" />
        </div>

        <div className="flex flex-col justify-center p-8 text-violet-50 md:col-span-5 md:p-10">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-300/25 bg-violet-400/10 px-3.5 py-1 text-[10px] tracking-[0.24em] text-violet-200 uppercase">
            <Sparkles className="h-3 w-3" />
            {item.tag}
          </div>
          <h3 className="font-display mt-5 text-3xl leading-tight sm:text-4xl">
            {item.title}
          </h3>
          {item.meta && (
            <p className="mt-2 text-xs tracking-[0.2em] text-violet-300/75 uppercase">
              {item.meta}
            </p>
          )}
          <div className="my-6 h-px w-16 bg-gradient-to-r from-violet-300/70 to-transparent" />
          <p className="text-sm leading-relaxed text-violet-100/80">{item.description}</p>
          <button
            onClick={onClose}
            className="mt-8 w-fit rounded-full border border-violet-200/30 bg-white/10 px-6 py-2.5 text-xs tracking-[0.2em] text-white uppercase transition hover:bg-white hover:text-violet-950"
          >
            Return to Gallery
          </button>
        </div>
      </div>
    </div>
  );
}
