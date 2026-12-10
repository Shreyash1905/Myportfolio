import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface ProfileImageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileImageModal = ({ isOpen, onClose }: ProfileImageModalProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const imageSrc = `${import.meta.env.BASE_URL}images/profile.jpg`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Shreyash Sahukar Profile Photograph"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-white/75 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full"
          >
            <button
              onClick={onClose}
              aria-label="Close profile image modal"
              className="absolute -top-11 right-0 z-10 inline-flex items-center gap-1.5 bg-white text-[#111016] border border-[#7252D6] px-3 py-1.5 text-xs font-medium hover:bg-[#E9E2FF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7252D6]"
            >
              <span>Close</span>
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="bg-[#FAFAFA] border border-[#D9D7DF] flex items-center justify-center overflow-hidden max-h-[75vh] shadow-sm">
              <img
                src={imageSrc}
                alt="Shreyash Sahukar"
                className="w-full h-auto max-h-[72vh] object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const BeyondTheBrowserButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Beyond the browser profile photo"
          className="group flex items-stretch bg-white border border-[#D9D7DF] hover:border-[#7252D6] shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7252D6]"
        >
          <div className="flex items-center gap-3 px-3 py-2">
            {/* 2x2 Lavender Checkerboard Icon */}
            <span
              className="w-7 h-7 grid grid-cols-2 border border-[#D9D7DF] shrink-0"
              aria-hidden="true"
            >
              <span className="bg-[#F4F0FF]" />
              <span className="bg-[#C9BEEF]" />
              <span className="bg-[#C9BEEF]" />
              <span className="bg-[#F4F0FF]" />
            </span>

            <span className="text-xs sm:text-sm font-semibold text-[#111016] whitespace-nowrap pr-2">
              Beyond the browser
            </span>
          </div>

          <span className="bg-[#7252D6] text-white px-4 py-2 text-xs sm:text-sm font-medium flex items-center justify-center group-hover:bg-[#5f41be] transition-colors">
            Open
          </span>
        </button>
      </div>

      <ProfileImageModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
};
