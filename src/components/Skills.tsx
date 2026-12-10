import { motion } from "framer-motion";
import { CheckSquare } from "lucide-react";

interface SkillRow {
  exportName: string;
  category: string;
  explanation: string;
  items: string[];
}

const skillRows: SkillRow[] = [
  {
    exportName: "languages",
    category: "Programming Languages",
    explanation: "what the code is written in",
    items: ["Java", "C", "C++", "Python", "JavaScript", "TypeScript"],
  },
  {
    exportName: "frontend",
    category: "Frontend Development",
    explanation: "how interfaces are structured",
    items: ["HTML", "CSS", "React", "Tailwind CSS", "Vite"],
  },
  {
    exportName: "backend",
    category: "Backend Development",
    explanation: "APIs and server-side logic",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
  },
  {
    exportName: "databases",
    category: "Databases",
    explanation: "where application data lives",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"],
  },
  {
    exportName: "tools",
    category: "Tools & Platforms",
    explanation: "daily engineering instruments",
    items: ["Git", "GitHub", "VS Code", "Docker", "Figma"],
  },
  {
    exportName: "uiux",
    category: "UI/UX Design",
    explanation: "from wireframe to prototype",
    items: [
      "Wireframing",
      "Prototyping",
      "Responsive Design",
      "Design Systems",
    ],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="section-padding border-t border-[#D9D7DF] bg-[#FAFAFA]/80">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#777582] mb-3">
            Skills
          </p>
          <h2
            className="font-bold text-[#111016] leading-[1.08] tracking-[-0.03em]"
            style={{ fontSize: "clamp(1.85rem, 4vw, 2.75rem)" }}
          >
            The stack, <span className="editorial-highlight">as source</span>.
          </h2>
        </motion.div>

        {/* Code-editor style container */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="bg-white border border-[#111016] purple-offset-shadow"
        >
          {/* Editor Header */}
          <div className="px-4 sm:px-6 py-3 bg-[#FAFAFA] border-b border-[#D9D7DF] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs sm:text-sm text-[#111016]">
              <span className="w-2.5 h-2.5 bg-[#7252D6] inline-block" />
              <span>skills.ts</span>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="text-[#555363]">Built ✓ Ready</span>
            </div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-[#D9D7DF]">
            {skillRows.map((row) => (
              <div
                key={row.exportName}
                className="px-4 sm:px-6 py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#FAFAFA] transition-colors"
              >
                <div className="md:col-span-4 flex items-start gap-3">
                  <CheckSquare className="w-4 h-4 text-[#111016] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-mono text-xs sm:text-sm text-[#111016]">
                      <span className="text-[#7252D6]">export const</span>{" "}
                      <span className="font-semibold">{row.exportName}</span>
                    </p>
                    <p className="text-xs text-[#777582] mt-0.5">
                      {row.category} — {row.explanation}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-8 flex flex-wrap gap-2">
                  {row.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 bg-white border border-[#D9D7DF] text-xs font-medium text-[#111016] hover:border-[#7252D6] transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
