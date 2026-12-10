import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Cpu,
} from "lucide-react";
import { projects } from "@/data/projects";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-4 pt-24">
          <div className="text-center max-w-md">
            <h1 className="font-display text-2xl font-bold text-foreground mb-2">
              Project Not Found
            </h1>
            <p className="text-muted-foreground mb-6">
              The project case study you&apos;re looking for doesn&apos;t exist.
            </p>
            <Button asChild>
              <Link to="/" className="inline-flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Portfolio
              </Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const cs = project.caseStudy;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        <div className="container-custom max-w-4xl">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>

          {/* Header */}
          <div className="mb-10">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <Badge variant="secondary">{project.status}</Badge>
              <span className="font-mono text-xs text-muted-foreground">
                {project.statusDetail}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-3">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {project.description}
            </p>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-3 mt-6">
              {project.githubUrl ? (
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4" />
                    GitHub Repository
                  </a>
                </Button>
              ) : (
                <span className="text-xs font-mono text-muted-foreground px-3 py-1.5 rounded-md border border-border bg-card">
                  GitHub Repository: Private / Not linked yet
                </span>
              )}

              {project.liveUrl ? (
                <Button asChild size="sm" className="gap-2">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                </Button>
              ) : (
                <span className="text-xs font-mono text-muted-foreground px-3 py-1.5 rounded-md border border-border bg-card">
                  Live Demo: Preview coming soon
                </span>
              )}
            </div>
          </div>

          {/* Screenshot / Preview */}
          <div className="rounded-2xl border border-border bg-muted/40 h-64 sm:h-80 flex items-center justify-center overflow-hidden mb-12">
            {project.screenshot ? (
              <img
                src={project.screenshot}
                alt={`${project.shortTitle} screenshot`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center px-4">
                <div className="p-3 rounded-xl bg-background border border-border text-muted-foreground inline-flex mb-2">
                  <Layers className="w-6 h-6" />
                </div>
                <p className="font-mono text-xs text-muted-foreground">
                  Preview coming soon
                </p>
              </div>
            )}
          </div>

          {/* Case Study Sections */}
          <div className="space-y-10">
            {cs && (
              <>
                <section>
                  <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                    Project Overview
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">{cs.overview}</p>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <section className="p-6 rounded-2xl border border-border bg-card">
                    <h2 className="font-display text-lg font-semibold text-foreground mb-2">
                      Problem Statement
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {cs.problemStatement}
                    </p>
                  </section>

                  <section className="p-6 rounded-2xl border border-border bg-card">
                    <h2 className="font-display text-lg font-semibold text-foreground mb-2">
                      Proposed Solution
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {cs.proposedSolution}
                    </p>
                  </section>
                </div>

                <section>
                  <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                    My Role
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">{cs.myRole}</p>
                </section>
              </>
            )}

            {/* Key Features */}
            <section>
              <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                Key Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.keyFeatures.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl border border-border bg-card"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Technology Stack */}
            <section>
              <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                Technology Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-muted text-foreground text-xs font-medium border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* Architecture */}
            {cs?.architecture && (
              <section className="p-6 rounded-2xl border border-border bg-card">
                <div className="flex items-center gap-2 mb-2">
                  <Cpu className="w-5 h-5 text-primary" />
                  <h2 className="font-display text-lg font-semibold text-foreground">
                    System Architecture
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {cs.architecture}
                </p>
              </section>
            )}

            {/* Challenges & Learnings */}
            {cs && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <section className="p-6 rounded-2xl border border-border bg-card">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-5 h-5 text-primary" />
                    <h2 className="font-display text-lg font-semibold text-foreground">
                      Challenges Faced
                    </h2>
                  </div>
                  <ul className="space-y-2.5">
                    {cs.challengesFaced.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-muted-foreground flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="p-6 rounded-2xl border border-border bg-card">
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="w-5 h-5 text-primary" />
                    <h2 className="font-display text-lg font-semibold text-foreground">
                      What I Learned
                    </h2>
                  </div>
                  <ul className="space-y-2.5">
                    {cs.whatILearned.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-muted-foreground flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetail;
