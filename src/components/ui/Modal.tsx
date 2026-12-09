import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  aspect?: 'portrait' | 'landscape';
  type?: 'video' | 'content';
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  aspect = 'portrait',
  type = 'video',
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
        document.body.style.overflow = 'hidden';
      }
    } else {
      if (dialog.open) {
        dialog.close();
        document.body.style.overflow = '';
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
      document.body.style.overflow = '';
    };

    dialog.addEventListener('close', handleClose);
    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;

    // Apply backdrop click fallback only if the native closedby attribute is not supported
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;

        const rect = dialog.getBoundingClientRect();
        const isDialogContent = (
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width
        );

        if (!isDialogContent) {
          dialog.close();
        }
      };

      dialog.addEventListener('click', handleBackdropClick);
      return () => {
        dialog.removeEventListener('click', handleBackdropClick);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Video aspect ratio layouts
  const videoSizeClasses =
    aspect === 'portrait'
      ? 'w-[90vw] max-w-[380px] sm:max-w-[450px] aspect-[9/16]'
      : 'w-[95vw] max-w-[800px] aspect-[16/9]';

  if (type === 'content') {
    return (
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="modal-title"
        className="fixed inset-0 m-auto z-[2000] p-0 rounded-3xl border border-border-rengi bg-[#090f1e] overflow-hidden shadow-2xl animate-scale-up backdrop:bg-black/90 backdrop:backdrop-blur-md outline-none w-[95vw] max-w-[700px] h-auto max-h-[85vh] flex flex-col"
      >
        {/* Sticky Header with Title and Close Button */}
        <div className="flex justify-between items-center bg-[#090f1e]/98 backdrop-blur px-6 py-5 border-b border-white/5 sticky top-0 z-30 shrink-0">
          <span id="modal-title" className="text-white text-lg font-bold font-heading drop-shadow truncate max-w-[80%]">
            {title}
          </span>
          <button 
            onClick={() => dialogRef.current?.close()}
            aria-label="Modalı bağla"
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-mor text-white hover:text-white flex items-center justify-center transition-all border border-white/10 active:scale-90 cursor-pointer shrink-0"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
        </div>

        {/* Content Body Container (Scrollable) */}
        <div className="flex-grow w-full overflow-y-auto p-6 md:p-8 custom-scrollbar bg-[#090f1e]">
          {children}
        </div>
      </dialog>
    );
  }

  // Fallback to Video layout
  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="modal-title"
      className={`fixed inset-0 m-auto z-[2000] p-0 rounded-3xl border border-border-rengi bg-black overflow-hidden shadow-2xl animate-scale-up backdrop:bg-black/90 backdrop:backdrop-blur-md outline-none ${videoSizeClasses}`}
    >
      <div className="w-full h-full relative flex flex-col justify-between">
        {/* Absolute header for video overlays */}
        <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-center bg-gradient-to-b from-black/85 to-transparent p-2 rounded-t-lg">
          <span id="modal-title" className="text-white text-xs sm:text-sm font-bold truncate max-w-[70%] font-heading drop-shadow">
            {title}
          </span>
          <button 
            onClick={() => dialogRef.current?.close()}
            aria-label="Modalı bağla"
            className="w-9 h-9 rounded-full bg-black/60 hover:bg-mor text-white flex items-center justify-center transition-all border border-white/10 active:scale-90 cursor-pointer"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
        </div>

        {/* Modal Content container */}
        <div className="flex-grow w-full h-full flex items-center justify-center bg-black">
          {children}
        </div>
      </div>
    </dialog>
  );
}
