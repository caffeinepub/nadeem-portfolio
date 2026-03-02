import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Briefcase,
  Building2,
  Calendar,
  ChevronRight,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Target,
  User,
  Wrench,
} from "lucide-react";
import { AnimatePresence, type Variants, motion } from "motion/react";
import { useGetJobPortfolio } from "./hooks/useQueries";

/* ── Fade-up animation variants ─────────────────────────── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const, delay: i * 0.1 },
  }),
};

/* ── Section wrapper ─────────────────────────────────────── */
function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      className={`py-16 md:py-20 ${className}`}
    >
      {children}
    </motion.section>
  );
}

/* ── Section heading ─────────────────────────────────────── */
function SectionHeading({
  icon: Icon,
  label,
  title,
}: {
  icon: React.ElementType;
  label: string;
  title: string;
}) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-gold" />
        <span className="section-label">{label}</span>
      </div>
      <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
        {title}
      </h2>
      <div className="divider-gold mt-4 w-24" />
    </div>
  );
}

/* ── Loading skeleton ────────────────────────────────────── */
function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav skeleton */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-surface-1 border-b border-border z-50 flex items-center px-8 gap-6">
        {["nav-1", "nav-2", "nav-3", "nav-4", "nav-5", "nav-6"].map((k) => (
          <Skeleton key={k} className="h-4 w-16 bg-surface-3" />
        ))}
      </div>
      {/* Hero skeleton */}
      <div className="h-[520px] bg-surface-1 flex flex-col items-center justify-center gap-6 pt-16">
        <Skeleton className="h-16 w-72 bg-surface-3" />
        <Skeleton className="h-5 w-96 bg-surface-3" />
        <Skeleton className="h-4 w-64 bg-surface-3" />
      </div>
      {/* Content skeletons */}
      <div className="container mx-auto px-4 py-16 space-y-12">
        {["s1", "s2", "s3", "s4"].map((k) => (
          <div key={k} className="space-y-4">
            <Skeleton className="h-6 w-40 bg-surface-2" />
            <Skeleton className="h-28 w-full bg-surface-2" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Navbar ──────────────────────────────────────────────── */
const NAV_LINKS = [
  { href: "#objective", label: "Objective" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#profile", label: "Profile" },
  { href: "#contact", label: "Contact" },
];

function Navbar({ name }: { name: string }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-1/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        <span className="font-display text-lg font-semibold text-gradient-gold tracking-wide">
          {name}
        </span>
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-gold transition-colors duration-200 rounded-md hover:bg-surface-2"
            >
              {link.label}
            </a>
          ))}
        </nav>
        {/* Mobile nav toggle placeholder — all links in mobile via scrollable row */}
        <nav className="flex md:hidden overflow-x-auto gap-1 max-w-[70vw] scrollbar-none">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 px-2 py-1 text-xs font-medium text-muted-foreground hover:text-gold transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

/* ── Hero ────────────────────────────────────────────────── */
function Hero({
  name,
  objective,
}: {
  name: string;
  objective: string;
}) {
  // Use first sentence as tagline
  const tagline = objective.split(".")[0].trim();

  return (
    <div
      className="relative min-h-[520px] flex items-center overflow-hidden pt-16"
      style={{
        backgroundImage:
          "url('/assets/generated/hero-bg-pattern.dim_1400x600.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-background/85" />

      {/* Decorative large initial */}
      <div
        className="absolute right-[5%] top-1/2 -translate-y-1/2 font-display font-black select-none pointer-events-none"
        style={{
          fontSize: "clamp(180px, 30vw, 360px)",
          color: "oklch(0.76 0.13 80 / 0.05)",
          lineHeight: 1,
          letterSpacing: "-0.05em",
        }}
        aria-hidden="true"
      >
        N
      </div>

      <div className="relative container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row items-center md:items-start gap-10"
        >
          {/* Profile Photo */}
          <div className="shrink-0">
            <div
              className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4 shadow-xl"
              style={{ borderColor: "oklch(0.76 0.13 80 / 0.7)" }}
            >
              <img
                src="/assets/uploads/linkdin-profile-1-1.png"
                alt={`${name}`}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Text content */}
          <div>
            <p className="section-label mb-4">Portfolio</p>
            <h1
              className="font-display font-bold text-gradient-gold mb-4 leading-none tracking-tight"
              style={{ fontSize: "clamp(3rem, 10vw, 6rem)" }}
            >
              {name}
            </h1>
            <p className="text-foreground/80 text-lg md:text-xl max-w-xl mb-8 font-light leading-relaxed">
              {tagline}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-gold text-[oklch(0.12_0.005_255)] font-semibold text-sm hover:opacity-90 transition-opacity"
                style={{ backgroundColor: "oklch(0.76 0.13 80)" }}
              >
                Get in Touch <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md border border-border text-foreground/80 font-medium text-sm hover:border-gold hover:text-gold transition-colors"
              >
                View Experience
              </a>
              <a
                href="https://www.linkedin.com/in/md-nadeem-3205a4258/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md border border-[#0077B5]/50 text-[#0077B5] font-medium text-sm hover:bg-[#0077B5] hover:text-white transition-all duration-200"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ── Main App ────────────────────────────────────────────── */
export default function App() {
  const { data: portfolio, isLoading, isError } = useGetJobPortfolio();

  if (isLoading) return <LoadingSkeleton />;

  if (isError || !portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground text-lg">
            Unable to load portfolio. Please try again.
          </p>
        </div>
      </div>
    );
  }

  const {
    name,
    objective,
    contactInfo,
    personalInfo,
    workExperiences,
    education,
    skills,
  } = portfolio;

  return (
    <AnimatePresence>
      <div className="min-h-screen bg-background font-body">
        <Navbar name={name} />
        <Hero name={name} objective={objective} />

        <main className="container mx-auto px-4">
          {/* ── Objective ──────────────────────────────── */}
          <Section id="objective">
            <SectionHeading
              icon={Target}
              label="Career Objective"
              title="What I'm Looking For"
            />
            <div className="bg-surface-1 rounded-xl border border-border p-8 shadow-card relative overflow-hidden">
              {/* Decorative quote mark */}
              <span
                className="absolute top-4 left-6 font-display text-[80px] leading-none select-none text-gold/10"
                aria-hidden="true"
              >
                "
              </span>
              <p className="text-foreground/85 text-lg leading-relaxed relative z-10 pl-6">
                {objective}
              </p>
            </div>
          </Section>

          {/* ── Work Experience ─────────────────────────── */}
          <Section id="experience">
            <SectionHeading
              icon={Briefcase}
              label="Work History"
              title="Professional Experience"
            />
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-3 bottom-3 w-px bg-gradient-to-b from-gold/60 via-gold/20 to-transparent hidden md:block" />

              <div className="space-y-6">
                {workExperiences.map((exp, i) => (
                  <motion.div
                    key={`${exp.companyName}-${exp.startDate}`}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="relative"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-[18px] top-6 w-3 h-3 rounded-full bg-gold border-2 border-background hidden md:block" />

                    <div className="md:ml-16 bg-surface-1 rounded-xl border border-border p-6 shadow-card hover:border-gold/30 transition-colors duration-300">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                        <div>
                          <h3 className="font-display text-xl font-semibold text-foreground mb-1">
                            {exp.role}
                          </h3>
                          <div className="flex items-center gap-2 text-gold-muted">
                            <Building2 className="w-4 h-4 text-gold" />
                            <span className="font-medium text-gold">
                              {exp.companyName}
                            </span>
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <div className="flex items-center gap-1.5 text-sm text-muted-foreground justify-end">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>
                              {exp.startDate} — {exp.endDate}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 text-sm text-muted-foreground justify-end mt-1">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Section>

          {/* ── Skills ──────────────────────────────────── */}
          <Section id="skills">
            <SectionHeading
              icon={Wrench}
              label="Competencies"
              title="Skills & Expertise"
            />
            <div className="bg-surface-1 rounded-xl border border-border p-8 shadow-card">
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, i) => (
                  <motion.div
                    key={skill}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                  >
                    <Badge
                      variant="secondary"
                      className="px-4 py-2 text-sm font-medium border border-gold/25 text-foreground/90 bg-surface-2 hover:bg-surface-3 hover:border-gold/50 transition-all duration-200 cursor-default"
                      style={{
                        background: "oklch(0.22 0.01 255)",
                        borderColor: "oklch(0.76 0.13 80 / 0.25)",
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full mr-2 inline-block"
                        style={{ backgroundColor: "oklch(0.76 0.13 80)" }}
                      />
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          </Section>

          {/* ── Education ───────────────────────────────── */}
          <Section id="education">
            <SectionHeading
              icon={GraduationCap}
              label="Academic Background"
              title="Education"
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {education.map((edu, i) => (
                <motion.div
                  key={`${edu.degree}-${edu.year}`}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="bg-surface-1 rounded-xl border border-border p-6 shadow-card hover:border-gold/30 transition-colors duration-300 group"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                    style={{
                      background: "oklch(0.76 0.13 80 / 0.12)",
                    }}
                  >
                    <GraduationCap className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-gold transition-colors">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    {edu.institution}
                  </p>
                  <p className="text-xs font-medium text-gold-muted">
                    Year: {edu.year}
                  </p>
                </motion.div>
              ))}
            </div>
          </Section>

          {/* ── Personal Profile ────────────────────────── */}
          <Section id="profile">
            <SectionHeading
              icon={User}
              label="Personal Details"
              title="Personal Profile"
            />
            <div className="bg-surface-1 rounded-xl border border-border shadow-card overflow-hidden">
              <div className="grid sm:grid-cols-2 gap-0">
                {[
                  { label: "Father's Name", value: personalInfo.fatherName },
                  { label: "Date of Birth", value: personalInfo.dob },
                  { label: "Sex", value: personalInfo.sex },
                  {
                    label: "Marital Status",
                    value: personalInfo.maritalStatus,
                  },
                  { label: "Nationality", value: personalInfo.nationality },
                  { label: "Languages Known", value: personalInfo.languages },
                  { label: "Hobbies", value: personalInfo.hobbies },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 p-5 border-b border-border last:border-b-0 sm:odd:border-r hover:bg-surface-2 transition-colors duration-200"
                  >
                    <div
                      className="w-1 h-full min-h-[2rem] rounded-full shrink-0"
                      style={{ backgroundColor: "oklch(0.76 0.13 80 / 0.5)" }}
                    />
                    <div>
                      <p className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-1">
                        {item.label}
                      </p>
                      <p className="text-foreground font-medium">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* ── Contact ─────────────────────────────────── */}
          <Section id="contact" className="pb-20">
            <SectionHeading
              icon={Mail}
              label="Get in Touch"
              title="Contact Information"
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: Phone,
                  label: "Phone",
                  value: contactInfo.phone,
                  href: `tel:${contactInfo.phone}`,
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: contactInfo.email,
                  href: `mailto:${contactInfo.email}`,
                },
                {
                  icon: MapPin,
                  label: "Address",
                  value: contactInfo.address,
                  href: undefined,
                },
                {
                  icon: Linkedin,
                  label: "LinkedIn",
                  value: "md-nadeem-3205a4258",
                  href: "https://www.linkedin.com/in/md-nadeem-3205a4258/",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      className="flex flex-col items-center text-center p-8 bg-surface-1 rounded-xl border border-border shadow-card hover:border-gold/40 hover:shadow-[0_0_24px_2px_oklch(0.76_0.13_80_/_0.12)] transition-all duration-300 group block"
                    >
                      <ContactCard {...item} />
                    </a>
                  ) : (
                    <div className="flex flex-col items-center text-center p-8 bg-surface-1 rounded-xl border border-border shadow-card">
                      <ContactCard {...item} />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </Section>
        </main>

        {/* ── Footer ──────────────────────────────────── */}
        <footer className="border-t border-border py-6 bg-surface-1">
          <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
            <span className="font-display text-gold-muted">{name}</span>
            <span>
              © {new Date().getFullYear()}. Built with{" "}
              <span style={{ color: "oklch(0.76 0.13 80)" }}>♥</span> using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  window.location.hostname,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </footer>
      </div>
    </AnimatePresence>
  );
}

/* ── Contact card inner ──────────────────────────────────── */
function ContactCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <>
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
        style={{ background: "oklch(0.76 0.13 80 / 0.12)" }}
      >
        <Icon className="w-6 h-6 text-gold" />
      </div>
      <p className="section-label mb-2">{label}</p>
      <p className="text-foreground font-medium text-sm leading-relaxed break-all">
        {value}
      </p>
    </>
  );
}
