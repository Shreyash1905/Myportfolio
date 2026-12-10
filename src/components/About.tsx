import { useState } from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { SudokuBoard } from "@/components/SudokuBoard";
import { toast } from "sonner";

interface TimelineEntry {
  id: string;
  section: "Experience" | "Education" | "Achievements";
  title: string;
  subtitle: string;
  meta?: string;
}

const timelineEntries: TimelineEntry[] = [
  {
    id: "exp-dhee",
    section: "Experience",
    title: "Java Full Stack Trainee",
    subtitle: "Dhee Coding",
  },
  {
    id: "exp-hyperionyx",
    section: "Experience",
    title: "UI/UX Design Intern",
    subtitle: "Hyperionyx Technologies",
    meta: "Nov 2024 – Dec 2024",
  },
  {
    id: "edu-sdmit",
    section: "Education",
    title: "B.E. Computer Science and Engineering",
    subtitle: "SDM Institute of Technology, Ujire",
    meta: "2024–2028",
  },
  {
    id: "edu-nps",
    section: "Education",
    title: "PUC – PCMB",
    subtitle: "NPS PU College, Kalaburagi",
    meta: "2022–2024",
  },
  {
    id: "ach-sih",
    section: "Achievements",
    title: "Smart India Hackathon 2026",
    subtitle: "Krushi Sathi — First-round PPT selection",
    meta: "2026",
  },
  {
    id: "ach-wave",
    section: "Achievements",
    title: "WAVE 3.0",
    subtitle: "National-level hackathon participation",
    meta: "2026",
  },
  {
    id: "ach-hackvyuha",
    section: "Achievements",
    title: "HackVyuha 2025",
    subtitle: "National-level hackathon — Manufacturing Dashboard",
    meta: "2025",
  },
];

const beyondWorkTags = [
  "Founder & Student Coordinator – TISA",
  "Technical community activities",
  "Project development",
  "Basketball",
  "Technology exploration",
];

export const About = () => {
  const [activeId, setActiveId] = useState<string>("exp-dhee");

  const handleResumeClick = () => {
    if (personalInfo.resumeUrl) {
      window.open(personalInfo.resumeUrl, "_blank", "noopener,noreferrer");
    } else {
      toast.info("Resume PDF will be available for download soon. Feel free to reach out via email!");
    }
  };

  const sections: ("Experience" | "Education" | "Achievements")[] = [
    "Experience",
    "Education",
    "Achievements",
  ];

  return (
    <section id="about" className="section-padding border-t border-[#D9D7DF]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#777582] mb-3">
            About
          </p>

          <h2
            className="font-bold text-[#111016] leading-[1.08] tracking-[-0.03em] mb-6 max-w-3xl"
            style={{ fontSize: "clamp(1.85rem, 4vw, 2.75rem)" }}
          >
            A student builder focused on{" "}
            <span className="editorial-highlight">practical software</span> and
            thoughtful design.
          </h2>

          <div className="max-w-3xl space-y-3 text-sm sm:text-base text-[#555363] leading-relaxed mb-12">
            {personalInfo.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <div className="pt-2">
              <button
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2 bg-white text-[#111016] border border-[#D9D7DF] px-4 py-2 text-xs sm:text-sm font-medium hover:border-[#111016] transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          {/* Two-column layout: Sudoku Left, Interactive Timeline Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Interactive Sudoku */}
            <div className="lg:col-span-5">
              <SudokuBoard />
            </div>

            {/* Right: Profile Timeline */}
            <div className="lg:col-span-7 space-y-8">
              {sections.map((sectionName) => {
                const items = timelineEntries.filter((e) => e.section === sectionName);
                return (
                  <div key={sectionName}>
                    <h3 className="font-mono text-xs uppercase tracking-widest text-[#777582] mb-3">
                      {sectionName}
                    </h3>
                    <div className="border-t border-[#D9D7DF]">
                      {items.map((item) => {
                        const isActive = activeId === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveId(item.id)}
                            onMouseEnter={() => setActiveId(item.id)}
                            className={`w-full text-left px-4 py-3.5 border-b border-[#D9D7DF] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7252D6] ${
                              isActive
                                ? "bg-[#E9E2FF]/75 border-l-4 border-l-[#7252D6]"
                                : "bg-white/60 border-l-4 border-l-transparent hover:bg-[#FAFAFA]"
                            }`}
                          >
                            <div>
                              <p
                                className={`text-sm sm:text-base transition-colors ${
                                  isActive
                                    ? "font-bold text-[#111016]"
                                    : "font-semibold text-[#111016]/85"
                                }`}
                              >
                                {item.title}
                              </p>
                              <p className="text-xs sm:text-sm text-[#555363]">
                                {item.subtitle}
                              </p>
                            </div>
                            {item.meta && (
                              <span className="font-mono text-xs text-[#777582] shrink-0">
                                {item.meta}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Beyond Work */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#777582] mb-3">
                  Beyond Work
                </h3>
                <div className="flex flex-wrap gap-2">
                  {beyondWorkTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 bg-white border border-[#D9D7DF] text-xs font-medium text-[#111016] hover:border-[#7252D6] hover:bg-[#E9E2FF]/40 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
