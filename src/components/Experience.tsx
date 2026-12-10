import { motion } from "framer-motion";
import { experiences } from "@/data/portfolioData";

export const Experience = () => {
  return (
    <section id="experience" className="section-padding border-t border-[#D9D7DF] bg-[#FAFAFA]/80">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#777582] mb-3">
            Experience
          </p>
          <h2
            className="font-bold text-[#111016] leading-[1.08] tracking-[-0.03em]"
            style={{ fontSize: "clamp(1.85rem, 4vw, 2.75rem)" }}
          >
            Industry <span className="editorial-highlight">experience</span>.
          </h2>
        </motion.div>

        <div className="border-l-2 border-[#7252D6] pl-6 sm:pl-8 space-y-8 max-w-3xl">
          {experiences.map((exp) => (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4 }}
              className="relative bg-white border border-[#D9D7DF] p-6 sm:p-8"
            >
              <span className="w-3 h-3 bg-[#7252D6] absolute -left-[31px] sm:-left-[39px] top-8" />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#111016]">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-[#7252D6]">{exp.company}</p>
                </div>
                <span className="font-mono text-xs text-[#555363] bg-[#E9E2FF] px-2.5 py-1 w-fit">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-2.5">
                {exp.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-[#555363] flex items-start gap-2.5"
                  >
                    <span className="w-1.5 h-1.5 bg-[#111016] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
