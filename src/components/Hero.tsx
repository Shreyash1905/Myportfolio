import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "@/data/projects";

export const Hero = () => {
  const featured = projects.find((p) => p.id === "campusiq") ?? projects[0];

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="pt-12 pb-20 md:pt-20 md:pb-28">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex flex-wrap items-center gap-2 border border-[#D9D7DF] bg-white px-2.5 py-1 text-xs mb-6"
            >
              <span className="bg-[#E9E2FF] text-[#111016] font-medium px-1.5 py-0.5">
                Dhee Coding Lab
              </span>
              <span className="text-[#555363]">Java Full Stack Trainee</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-bold text-[#111016] leading-[0.98] tracking-[-0.04em] mb-6"
              style={{ fontSize: "clamp(2.85rem, 6.5vw, 4.75rem)" }}
            >
              Shreyash
              <br />
              Sahukar
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="text-lg sm:text-xl text-[#111016] leading-relaxed mb-4 max-w-xl"
            >
              I build{" "}
              <span className="editorial-highlight font-medium">
                practical digital solutions
              </span>{" "}
              through software development, AI and thoughtful design.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="text-sm sm:text-base text-[#555363] leading-relaxed mb-8 max-w-xl"
            >
              I&apos;m a Computer Science and Engineering student who enjoys exploring
              technologies, developing useful products and turning ideas into working
              solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3"
            >
              <button
                onClick={() => scrollTo("#projects")}
                className="inline-flex items-center gap-2 bg-[#111016] text-white px-5 py-3 text-sm font-medium hover:bg-[#7252D6] transition-colors"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollTo("#contact")}
                className="inline-flex items-center gap-2 bg-white text-[#111016] border border-[#D9D7DF] px-5 py-3 text-sm font-medium hover:border-[#111016] transition-colors"
              >
                <span>Get in Touch</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Featured Project Preview Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="bg-white border border-[#111016] purple-offset-shadow">
              {/* Browser-style header */}
              <div className="px-4 py-2.5 bg-[#FAFAFA] border-b border-[#7252D6] flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-[#555363]">
                  <span className="w-2.5 h-2.5 bg-[#7252D6] inline-block" />
                  <span>campusiq.app</span>
                </div>
                <span className="font-mono text-[11px] text-[#777582]">
                  {featured.status}
                </span>
              </div>

              {/* Panel Body */}
              <div className="p-6">
                <span className="inline-block bg-[#E9E2FF] text-[#111016] text-[11px] font-medium px-2 py-0.5 mb-3">
                  Featured Project
                </span>

                <h2 className="text-xl sm:text-2xl font-bold text-[#111016] tracking-tight mb-2">
                  {featured.shortTitle}
                </h2>

                <p className="text-sm text-[#555363] leading-relaxed mb-5">
                  {featured.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {featured.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[11px] font-mono bg-[#FAFAFA] border border-[#D9D7DF] text-[#555363]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/projects/${featured.slug}`}
                  className="inline-flex items-center gap-2 bg-[#111016] text-white px-4 py-2.5 text-xs sm:text-sm font-medium hover:bg-[#7252D6] transition-colors"
                >
                  <span>Open Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="mt-4">
              <button
                onClick={() => scrollTo("#projects")}
                className="text-xs font-mono text-[#555363] hover:text-[#111016] underline underline-offset-4 transition-colors"
              >
                Every project I&apos;ve built →
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
