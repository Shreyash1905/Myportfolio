import { personalInfo } from "@/data/portfolioData";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#111016] bg-white pt-14 pb-10">
      <div className="container-custom">
        {/* Oversized Typography */}
        <div className="overflow-hidden border-b border-[#111016] pb-6 mb-6">
          <p
            className="font-bold text-[#111016] leading-[0.92] tracking-[-0.04em] select-none"
            style={{ fontSize: "clamp(2.5rem, 10.5vw, 8.25rem)" }}
          >
            SHREYASH SAHUKAR
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#555363]">
          <p>{personalInfo.location}</p>

          <div className="flex items-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111016] transition-colors"
            >
              GitHub
            </a>
            <span className="text-[#D9D7DF]">|</span>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111016] transition-colors"
            >
              LinkedIn
            </a>
            <span className="text-[#D9D7DF]">|</span>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hover:text-[#111016] transition-colors"
            >
              Email
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="font-medium text-[#111016] hover:text-[#7252D6] transition-colors"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};
