import { motion } from "framer-motion";
import { leadershipActivities } from "@/data/portfolioData";

export const Leadership = () => {
  return (
    <section id="leadership" className="section-padding border-t border-[#D9D7DF] bg-[#FAFAFA]/80">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#777582] mb-3">
            Leadership &amp; Activities
          </p>
          <h2
            className="font-bold text-[#111016] leading-[1.08] tracking-[-0.03em]"
            style={{ fontSize: "clamp(1.85rem, 4vw, 2.75rem)" }}
          >
            Community &amp; <span className="editorial-highlight">student initiatives</span>.
          </h2>
        </motion.div>

        <div className="max-w-3xl space-y-6">
          {leadershipActivities.map((item) => (
            <motion.div
              key={item.organization}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4 }}
              className="bg-white border border-[#D9D7DF] p-6 sm:p-8 purple-offset-shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#111016]">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-[#7252D6]">
                    {item.organization}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#555363] bg-[#E9E2FF] px-2.5 py-1 w-fit">
                  {item.period}
                </span>
              </div>

              <p className="text-sm text-[#555363] leading-relaxed mb-4">
                {item.description}
              </p>

              <ul className="space-y-2">
                {item.responsibilities.map((resp) => (
                  <li
                    key={resp}
                    className="text-sm text-[#555363] flex items-start gap-2.5"
                  >
                    <span className="w-1.5 h-1.5 bg-[#7252D6] mt-2 shrink-0" />
                    <span>{resp}</span>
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
