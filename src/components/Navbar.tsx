import { useState, useEffect } from "react";
import { Menu, X, Github, Linkedin, FileText } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/data/portfolioData";
import { toast } from "sonner";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleResumeClick = () => {
    if (personalInfo.resumeUrl) {
      window.open(personalInfo.resumeUrl, "_blank", "noopener,noreferrer");
    } else {
      toast.info("Resume PDF will be available for download soon. Feel free to reach out via email!");
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 px-4 sm:px-6 lg:px-8 transition-all duration-300 ${
        scrolled ? "pt-2 pb-2" : "pt-4 pb-2"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <nav
          className={`bg-white border border-[#D9D7DF] px-4 sm:px-6 flex items-center justify-between transition-all duration-300 ${
            scrolled ? "py-2 shadow-sm" : "py-3"
          }`}
          aria-label="Main Navigation"
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="inline-flex items-center gap-2.5 font-semibold text-sm sm:text-base text-[#111016] tracking-tight"
          >
            <span className="w-3 h-3 bg-[#7252D6] inline-block shrink-0" />
            <span>Shreyash Sahukar</span>
          </a>

          {/* Right Controls */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-1.5 text-[#555363] hover:text-[#111016] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-1.5 text-[#555363] hover:text-[#111016] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              onClick={handleResumeClick}
              aria-label="Resume"
              title="Resume"
              className="p-1.5 text-[#555363] hover:text-[#111016] transition-colors"
            >
              <FileText className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className="inline-flex items-center gap-2 bg-[#111016] text-white px-3.5 py-2 text-xs sm:text-sm font-medium hover:bg-[#7252D6] transition-colors"
            >
              {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>Menu</span>
            </button>
          </div>
        </nav>

        {/* Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="mt-2 bg-white border border-[#D9D7DF] p-4 sm:p-6 purple-offset-shadow-sm"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="px-3 py-2.5 text-sm font-medium text-[#555363] hover:text-[#111016] hover:bg-[#E9E2FF]/60 transition-colors border border-transparent hover:border-[#D9D7DF]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
