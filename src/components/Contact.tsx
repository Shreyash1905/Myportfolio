import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Github,
  Linkedin,
  Loader2,
} from "lucide-react";
import { personalInfo } from "@/data/portfolioData";

interface FormData {
  name: string;
  email: string;
  title: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type FormStatus = "idle" | "sending" | "success" | "error";

export const Contact = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    title: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorDetail, setErrorDetail] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus("sending");
    setErrorDetail("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setStatus("success");
      setFormData({ name: "", email: "", title: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      console.error("SMTP contact submission failed:", err);
      setErrorDetail(
        err instanceof Error ? err.message : "Failed to send message."
      );
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section-padding border-t border-[#111016] bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#777582] mb-3">
            Contact
          </p>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2
                className="font-bold text-[#111016] leading-[1.05] tracking-[-0.03em] mb-4"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}
              >
                Let&apos;s build something{" "}
                <span className="editorial-highlight">meaningful</span>.
              </h2>
              <p className="text-base text-[#555363] max-w-xl">
                Have an interesting idea, a project or an opportunity? I&apos;d be happy
                to connect.
              </p>
            </div>

            {/* Prominent Email + Copy */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-lg sm:text-xl font-bold text-[#111016] editorial-highlight hover:text-[#7252D6] transition-colors"
              >
                {personalInfo.email}
              </a>
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#D9D7DF] text-xs font-medium text-[#111016] hover:border-[#111016] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#7252D6]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Social & Direct Links */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-5 bg-[#FAFAFA] border border-[#D9D7DF]">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#777582] mb-1">
                Phone
              </p>
              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                className="text-sm font-medium text-[#111016] hover:text-[#7252D6]"
              >
                {personalInfo.phone}
              </a>
            </div>

            <div className="flex gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-white border border-[#D9D7DF] text-sm font-medium text-[#111016] hover:border-[#111016] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-white border border-[#D9D7DF] text-sm font-medium text-[#111016] hover:border-[#111016] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right: EmailJS Contact Form */}
          <div className="lg:col-span-8">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 bg-white border border-[#111016] purple-offset-shadow space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono text-xs text-[#555363] mb-1.5"
                  >
                    Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D7DF] focus:border-[#7252D6] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono text-xs text-[#555363] mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D7DF] focus:border-[#7252D6] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="title"
                  className="block font-mono text-xs text-[#555363] mb-1.5"
                >
                  Subject (Optional)
                </label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  placeholder="Project collaboration, internship, etc."
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D7DF] focus:border-[#7252D6] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-xs text-[#555363] mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell me about your project or opportunity..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9D7DF] focus:border-[#7252D6] focus:outline-none resize-y"
                />
                {errors.message && (
                  <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                )}
              </div>

              {status === "success" && (
                <div className="flex items-center gap-2 p-3 bg-[#E9E2FF] border border-[#7252D6] text-[#111016] text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#7252D6] shrink-0" />
                  <span>Message sent successfully! I&apos;ll get back to you soon.</span>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-300 text-red-700 text-sm">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    {errorDetail || "Failed to send message."}{" "}
                    Please email me directly at{" "}
                    <a href={`mailto:${personalInfo.email}`} className="underline">
                      {personalInfo.email}
                    </a>
                    .
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 bg-[#111016] text-white px-6 py-3 text-sm font-medium hover:bg-[#7252D6] transition-colors disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
