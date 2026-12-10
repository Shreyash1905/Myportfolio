import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Github, ExternalLink, Layers } from "lucide-react";
import { projects, ProjectCategory } from "@/data/projects";

const categories: ("All" | ProjectCategory)[] = [
  "All",
  "Full-Stack",
  "AI / ML",
  "UI/UX Design",
  "Hackathon",
];

export const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedId, setSelectedId] = useState<string>(projects[0].id);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.categories.includes(selectedCategory));
  }, [selectedCategory]);

  const activeProject =
    filteredProjects.find((p) => p.id === selectedId) ?? filteredProjects[0] ?? projects[0];

  return (
    <section id="projects" className="section-padding border-t border-[#D9D7DF]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#777582] mb-3">
            Projects
          </p>
          <h2
            className="font-bold text-[#111016] leading-[1.08] tracking-[-0.03em] mb-6"
            style={{ fontSize: "clamp(1.85rem, 4vw, 2.75rem)" }}
          >
            Built through <span className="editorial-highlight">experimentation</span>.
          </h2>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  const firstMatch =
                    cat === "All"
                      ? projects[0]
                      : projects.find((p) => p.categories.includes(cat));
                  if (firstMatch) setSelectedId(firstMatch.id);
                }}
                className={`px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#111016] text-white border-[#111016]"
                    : "bg-white text-[#555363] border-[#D9D7DF] hover:border-[#111016] hover:text-[#111016]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Two-column interactive layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Vertical Project List */}
          <div className="lg:col-span-6 border-t border-[#D9D7DF]">
            {filteredProjects.map((project, index) => {
              const isSelected = activeProject.id === project.id;
              return (
                <button
                  key={project.id}
                  onClick={() => setSelectedId(project.id)}
                  className={`w-full text-left px-4 py-4 border-b border-[#D9D7DF] flex items-center justify-between gap-4 transition-colors ${
                    isSelected
                      ? "bg-[#E9E2FF]/75 border-l-4 border-l-[#7252D6]"
                      : "bg-white/70 hover:bg-[#FAFAFA]"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-8 h-8 shrink-0 border border-[#D9D7DF] bg-white flex items-center justify-center font-mono text-xs font-semibold text-[#111016]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-sm sm:text-base text-[#111016] truncate">
                        {project.shortTitle}
                      </p>
                      <p className="font-mono text-xs text-[#777582] truncate">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`text-xs font-mono shrink-0 ${
                      isSelected ? "text-[#111016] font-semibold" : "text-[#777582]"
                    }`}
                  >
                    {isSelected ? "Selected ↗" : "Inspect ↗"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Interactive Preview Panel */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="bg-white border border-[#111016] purple-offset-shadow"
              >
                {/* Browser-style header */}
                <div className="px-4 py-2.5 bg-[#FAFAFA] border-b border-[#7252D6] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#555363] truncate">
                    <span className="w-2.5 h-2.5 bg-[#7252D6] inline-block shrink-0" />
                    <span className="truncate">{activeProject.slug}.project</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#777582] shrink-0">
                    {activeProject.status}
                  </span>
                </div>

                {/* Preview Image or Clean Editorial UI Preview */}
                <div className="h-52 bg-[#FAFAFA] border-b border-[#D9D7DF] flex items-center justify-center overflow-hidden">
                  {activeProject.screenshot ? (
                    <img
                      src={activeProject.screenshot}
                      alt={`${activeProject.shortTitle} preview`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full p-4 flex flex-col justify-between bg-white">
                      {/* Mini App Topbar */}
                      <div className="flex items-center justify-between border-b border-[#D9D7DF] pb-2">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 bg-[#7252D6]" />
                          <span className="font-mono text-[11px] font-semibold text-[#111016]">
                            {activeProject.shortTitle}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] px-1.5 py-0.5 bg-[#E9E2FF] text-[#111016]">
                          {activeProject.category}
                        </span>
                      </div>

                      {/* Mini Feature Grid */}
                      <div className="grid grid-cols-2 gap-2 my-2 flex-1">
                        {activeProject.keyFeatures.slice(0, 4).map((feat, i) => (
                          <div
                            key={feat}
                            className={`p-2 border border-[#D9D7DF] flex flex-col justify-between ${
                              i === 0 ? "bg-[#E9E2FF]/35 border-[#7252D6]/50" : "bg-[#FAFAFA]"
                            }`}
                          >
                            <span className="font-mono text-[9px] text-[#777582]">
                              0{i + 1}
                            </span>
                            <span className="text-[11px] font-medium text-[#111016] leading-tight line-clamp-2">
                              {feat}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Mini Footer */}
                      <div className="flex items-center justify-between pt-1 border-t border-[#D9D7DF] text-[10px] font-mono text-[#777582]">
                        <span>{activeProject.status}</span>
                        <span>{activeProject.technologies.slice(0, 2).join(" • ")}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="p-6">
                  <span className="inline-block bg-[#E9E2FF] text-[#111016] text-[11px] font-medium px-2 py-0.5 mb-3">
                    {activeProject.statusDetail}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#111016] tracking-tight mb-2">
                    {activeProject.shortTitle}
                  </h3>

                  <p className="text-sm text-[#555363] leading-relaxed mb-5">
                    {activeProject.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[11px] font-mono bg-[#FAFAFA] border border-[#D9D7DF] text-[#555363]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3">
                    {activeProject.hasCaseStudy && (
                      <Link
                        to={`/projects/${activeProject.slug}`}
                        className="inline-flex items-center gap-2 bg-[#7252D6] text-white px-4 py-2.5 text-xs sm:text-sm font-medium hover:bg-[#111016] transition-colors"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    )}

                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-white text-[#111016] border border-[#D9D7DF] px-4 py-2.5 text-xs sm:text-sm font-medium hover:border-[#111016] transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-white text-[#111016] border border-[#D9D7DF] px-4 py-2.5 text-xs sm:text-sm font-medium hover:border-[#111016] transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
