import { motion } from "framer-motion";
import { educationList } from "@/data/portfolioData";

export const Education = () => {
  return (
    <section id="education" className="section-padding border-t border-[#D9D7DF]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#777582] mb-3">
            Education
          </p>
          <h2
            className="font-bold text-[#111016] leading-[1.08] tracking-[-0.03em]"
            style={{ fontSize: "clamp(1.85rem, 4vw, 2.75rem)" }}
          >
            Academic <span className="editorial-highlight">background</span>.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {educationList.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="p-6 bg-white border border-[#D9D7DF] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs bg-[#E9E2FF] text-[#111016] px-2 py-0.5 font-medium">
                    {edu.period}
                  </span>
                  <span className="font-mono text-xs text-[#777582]">{edu.status}</span>
                </div>

                <h3 className="text-lg font-bold text-[#111016] mb-1">
                  {edu.degree}
                </h3>
                <p className="text-sm font-medium text-[#7252D6] mb-1">
                  {edu.institution}
                </p>
                <p className="text-xs text-[#777582] mb-4">{edu.location}</p>

                {edu.highlights && (
                  <ul className="space-y-2 pt-3 border-t border-[#D9D7DF]">
                    {edu.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-xs text-[#555363] flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 bg-[#7252D6] mt-1.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
