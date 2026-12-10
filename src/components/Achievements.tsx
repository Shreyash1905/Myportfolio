import { motion } from "framer-motion";
import { achievements } from "@/data/portfolioData";

export const Achievements = () => {
  return (
    <section id="achievements" className="section-padding border-t border-[#D9D7DF]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#777582] mb-3">
            Achievements
          </p>
          <h2
            className="font-bold text-[#111016] leading-[1.08] tracking-[-0.03em]"
            style={{ fontSize: "clamp(1.85rem, 4vw, 2.75rem)" }}
          >
            Hackathons &amp; <span className="editorial-highlight">milestones</span>.
          </h2>
        </motion.div>

        <div className="border-t border-[#D9D7DF] max-w-4xl">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="py-6 border-b border-[#D9D7DF] grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start"
            >
              <div className="md:col-span-3 flex items-center gap-3">
                <span className="font-mono text-xs bg-[#E9E2FF] text-[#111016] px-2 py-0.5 font-medium">
                  {item.year}
                </span>
              </div>

              <div className="md:col-span-9">
                <h3 className="text-base sm:text-lg font-bold text-[#111016]">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-[#7252D6] mt-0.5 mb-2">
                  {item.subtitle}
                </p>
                <p className="text-sm text-[#555363] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
