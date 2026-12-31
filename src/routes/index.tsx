import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, BriefcaseBusiness, Check, ChevronDown, Code2, Download, ExternalLink, FileText, Github, Linkedin, Mail, Menu, Moon, Phone, Send, Sun, X } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { ProjectArt } from "@/data/portfolio-art";
import { achievements, education, experience, projects, skills, socialLinks, type ProjectCategory } from "@/data/portfolio";
import resume from "@/assets/kaushik-resume.pdf.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kaushik Roy | AI & Software Engineer" },
      { name: "description", content: "Kaushik Roy is an aspiring AI and Software Engineer building intelligent, data-driven solutions. Explore projects, skills, experience, and more." },
      { property: "og:title", content: "Kaushik Roy | AI & Software Engineer" },
      { property: "og:description", content: "Explore the projects, skills and experience of Kaushik Roy, an aspiring AI and Software Engineer." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Portfolio,
});

const navItems = ["About", "Skills", "Experience", "Projects", "Achievements", "Education", "Contact"];
const tags = ["AI Engineer", "Full-Stack Developer", "Problem Solver"];
const emailAddress = "kaushikroy.20x@gmail.com";
const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Keep your name under 100 characters."),
  email: z.string().trim().email("Enter a valid email address.").max(255, "Keep your email under 255 characters."),
  message: z.string().trim().min(1, "Please write a message.").max(1000, "Keep your message under 1000 characters."),
});

type SocialIconName = (typeof socialLinks)[number]["icon"];
function SocialIcon({ name }: { name: SocialIconName }) {
  if (name === "github") return <Github size={17} strokeWidth={1.8} />;
  if (name === "linkedin") return <Linkedin size={17} strokeWidth={1.8} />;
  if (name === "code") return <Code2 size={17} strokeWidth={1.8} />;
  return <Mail size={17} strokeWidth={1.8} />;
}
function Socials({ compact = false }: { compact?: boolean }) {
  return <div className="flex items-center gap-2.5">{socialLinks.map((link) => <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined} className="social-icon" aria-label={link.label} title={link.label}><SocialIcon name={link.icon} /></a>)}{!compact && <span className="ml-3 hidden text-xs text-muted-foreground sm:inline">Find me online</span>}</div>;
}
function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: .55, delay, ease: "easeOut" }} className={className}>{children}</motion.div>;
}
function SectionTitle({ number, title, subtitle }: { number: string; title: string; subtitle?: string }) {
  return <Reveal className="mb-11 md:mb-14"><p className="section-label mb-4">{number} / {title}</p><h2 className="section-heading">{title}<span className="text-primary">.</span></h2>{subtitle && <p className="section-intro mt-5">{subtitle}</p>}</Reveal>;
}
function Portfolio() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [themeReady, setThemeReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [tagIndex, setTagIndex] = useState(0);
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const [showTop, setShowTop] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});

  useEffect(() => {
    const saved = window.localStorage.getItem("kaushik-theme");
    if (saved === "light" || saved === "dark") setTheme(saved);
    setThemeReady(true);
  }, []);
  useEffect(() => { if (!themeReady) return; document.documentElement.classList.toggle("light", theme === "light"); window.localStorage.setItem("kaushik-theme", theme); }, [theme, themeReady]);
  useEffect(() => { const timer = window.setInterval(() => setTagIndex((index) => (index + 1) % tags.length), 3000); return () => window.clearInterval(timer); }, []);
  useEffect(() => {
    const ids = ["home", ...navItems.map((item) => item.toLowerCase())];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: "-18% 0px -54% 0px", threshold: [0, .15, .35, .6] });
    ids.forEach((id) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  const sendMessage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const issues: Partial<Record<keyof typeof form, string>> = {};
      result.error.issues.forEach((issue) => { const key = issue.path[0] as keyof typeof form; if (!issues[key]) issues[key] = issue.message; });
      setErrors(issues);
      return;
    }
    setErrors({});
    const subject = encodeURIComponent(`Portfolio inquiry from ${result.data.name}`);
    const body = encodeURIComponent(`From: ${result.data.name} <${result.data.email}>\n\n${result.data.message}`);
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    toast.success("Your email app is ready", { description: "Send the prepared message there to finish." });
  };

  return <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="site-shell flex h-[72px] items-center justify-between gap-5">
        <a href="#home" onClick={() => setMenuOpen(false)} className="font-display text-[23px] font-bold tracking-tight text-foreground" aria-label="Kaushik Roy, go to top">KR<span className="text-primary">.</span></a>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">{navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} data-active={active === item.toLowerCase()} className="nav-link text-[12px] font-medium">{item}</a>)}</nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} title={theme === "dark" ? "Light theme" : "Dark theme"}>{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</Button>
          <a href="#contact" className="outline-link hidden h-9 min-h-9 px-3.5 text-xs sm:inline-flex">Let's talk <ArrowUpRight size={14} /></a>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</Button>
        </div>
      </div>
      {menuOpen && <nav className="site-shell grid gap-1 border-t border-border py-3 lg:hidden" aria-label="Mobile navigation">{navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-2.5 text-sm text-ink-soft hover:bg-accent hover:text-foreground">{item}</a>)}</nav>}
    </header>

    <main>
      <section id="home" className="relative isolate flex min-h-[min(820px,100svh)] items-center overflow-hidden pt-28 pb-20 sm:min-h-[730px] sm:pb-24">
        <div className="ambient-grid pointer-events-none absolute inset-0 -z-10" /><div className="hero-aura pointer-events-none absolute -right-60 top-0 -z-10 h-[750px] w-[750px]" />
        <div className="site-shell grid items-center gap-12 md:grid-cols-[1.2fr_.8fr] md:gap-8">
          <div className="max-w-[720px]">
            <Reveal><p className="section-label mb-5 flex items-center gap-3"><span className="h-px w-7 bg-primary" /> HELLO, I'M KAUSHIK</p><h1 className="font-display text-[clamp(58px,8vw,108px)] font-semibold leading-[.98] tracking-[-.07em]">Kaushik<br /><span className="text-primary">Roy.</span></h1></Reveal>
            <Reveal delay={.12}><p className="mt-7 font-mono text-[14px] text-ink-soft sm:text-lg">&gt; <span className="type-caret text-primary" key={tagIndex}>{tags[tagIndex]}</span></p><p className="mt-6 max-w-[600px] text-[15px] leading-[1.8] text-muted-foreground sm:text-[17px]">Aspiring AI and Software Engineer with strong foundations in Machine Learning, Data Structures, Algorithms, and Python, passionate about building intelligent, data-driven solutions to real-world problems.</p></Reveal>
            <Reveal delay={.2}><div className="mt-9 flex flex-wrap gap-3"><Button asChild variant="hero" size="lg"><a href="#projects">View Projects <ArrowUpRight size={16} /></a></Button><a className="outline-link" href={resume.url} download="Kaushik-Roy-Resume.pdf" target="_blank" rel="noopener noreferrer"><Download size={15} /> Download Resume</a><a className="outline-link" href="#contact">Contact Me <ArrowRight size={15} /></a></div><div className="mt-10"><Socials /></div></Reveal>
          </div>
          <Reveal delay={.18} className="hidden justify-self-center md:block"><div className="relative flex size-[min(32vw,370px)] items-center justify-center"><div className="absolute inset-0 rounded-full border border-border" /><div className="absolute inset-5 rounded-full border border-dashed border-line-strong" /><div className="portrait-ring absolute inset-11 rounded-full p-[2px]"><img src="/kaushik-profile.jpg" alt="Portrait of Kaushik Roy" loading="lazy" className="h-full w-full rounded-full object-cover object-top" /></div><div className="absolute -left-7 bottom-13 glass-panel px-3 py-2 font-mono text-[10px] text-ink-soft">&lt; build /&gt;</div><div className="absolute -right-4 top-12 glass-panel px-3 py-2 font-mono text-[10px] text-primary">AI + CODE</div></div></Reveal>
        </div>
        <a href="#about" className="absolute bottom-5 left-1/2 -translate-x-1/2 text-muted-foreground transition-colors hover:text-primary" aria-label="Scroll to about"><ArrowDown size={19} /></a>
      </section>

      <section id="about" className="section"><div className="site-shell"><div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20"><div><SectionTitle number="01" title="About me" /><Reveal><p className="text-lg leading-[1.9] text-ink-soft">I’m an aspiring AI and Software Engineer who enjoys turning complex ideas into useful, real-world products. My work sits at the intersection of intelligent systems, thoughtful engineering, and a lot of curiosity.</p><p className="mt-5 leading-[1.9] text-muted-foreground">From training models to building full-stack applications, I’m always learning, experimenting, and looking for better ways to solve meaningful problems.</p><a href="#contact" className="mt-7 inline-flex items-center gap-2 font-semibold text-primary hover:underline">More about working together <ArrowUpRight size={16} /></a></Reveal></div><div className="grid grid-cols-2 gap-3 self-end sm:gap-4">{[{ value: "2023–27", label: "B.Tech in AI", detail: "NIET, Noida", icon: "01" }, { value: "400+", label: "Problems solved", detail: "On LeetCode", icon: "02" }, { value: "Runner-up", label: "Hackathon", detail: "Galgotias International", icon: "03" }, { value: "Vice President", label: "DSW Club", detail: "Leadership & initiatives", icon: "04" }].map((stat, i) => <Reveal key={stat.label} delay={i * .07} className="glass-panel min-h-[166px] p-5 transition-colors hover:border-primary/50 sm:p-6"><span className="font-mono text-[11px] text-primary">{stat.icon} /</span><p className="mt-6 font-display text-xl font-semibold tracking-tight sm:text-2xl">{stat.value}</p><p className="mt-2 text-[13px] font-medium text-ink-soft">{stat.label}</p><p className="mt-1 text-xs text-muted-foreground">{stat.detail}</p></Reveal>)}</div></div></div></section>

      <section id="skills" className="section bg-subtle"><div className="site-shell"><SectionTitle number="02" title="Skills & tools" subtitle="A growing toolkit for building smart, scalable, and considered digital experiences." /><div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">{skills.map((group, i) => <Reveal key={group.title} delay={(i % 3) * .07} className="glass-panel min-h-[190px] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"><div className="mb-6 flex items-center justify-between"><div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-md bg-accent text-primary"><Code2 size={17} /></span><h3 className="font-display text-lg font-semibold">{group.title}</h3></div><span className="font-mono text-[10px] text-muted-foreground">/{group.number}</span></div><div className="flex flex-wrap gap-2">{group.items.map((item) => <span key={item} className="mono-pill">{item}</span>)}</div></Reveal>)}</div></div></section>

      <section id="experience" className="section"><div className="site-shell"><SectionTitle number="03" title="Experience" subtitle="Practical work, measurable outcomes, and lessons learned along the way." /><div className="max-w-[860px] border-l border-line-strong pl-6 sm:pl-9">{experience.map((job) => <Reveal key={job.company} className="relative pb-3 before:absolute before:-left-[30px] before:top-2 before:size-[11px] before:rounded-full before:border-[3px] before:border-background before:bg-primary sm:before:-left-[42px]"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="section-label mb-3">{job.company}</p><h3 className="font-display text-2xl font-semibold tracking-tight">{job.role}</h3></div><span className="font-mono text-xs text-muted-foreground">{job.period}</span></div><p className="mt-5 max-w-[730px] leading-[1.85] text-muted-foreground">{job.description}</p><div className="mt-5 flex flex-wrap gap-2">{job.tags.map((tag) => <span key={tag} className="mono-pill">{tag}</span>)}</div></Reveal>)}</div></div></section>

      <section id="projects" className="section bg-subtle"><div className="site-shell"><div className="flex flex-wrap items-end justify-between gap-6"><SectionTitle number="04" title="Selected projects" subtitle="Things I’ve built, from intelligent verification to everyday digital experiences." /><div className="mb-11 flex flex-wrap gap-1 rounded-md border border-border bg-surface p-1" role="group" aria-label="Filter projects">{(["All", "AI / ML", "Full-Stack", "UI / Brand"] as const).map((option) => <Button key={option} variant={filter === option ? "filterActive" : "filter"} size="sm" onClick={() => setFilter(option)} aria-pressed={filter === option}>{option}</Button>)}</div></div><div className="grid gap-5 md:grid-cols-2">{projects.filter((project) => filter === "All" || project.category === filter).map((project, i) => <Reveal key={project.name} delay={i * .08} className="glass-panel group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"><ProjectArt kind={project.art} /><div className="flex flex-1 flex-col p-6"><div className="flex items-center justify-between font-mono text-[10px] text-primary"><span>PROJECT / {project.number}</span><span>{project.category.toUpperCase()}</span></div><h3 className="mt-5 font-display text-[27px] font-semibold tracking-tight">{project.name}</h3><p className="mt-1 text-sm text-ink-soft">{project.subtitle}</p><p className="mt-4 flex-1 text-[13px] leading-[1.8] text-muted-foreground">{project.description}</p><div className="mt-5 flex flex-wrap gap-1.5">{project.tags.map((tag) => <span className="mono-pill" key={tag}>{tag}</span>)}</div><div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2.5 border-t border-border pt-5">{project.brandIdentityPdf && <a href={project.brandIdentityPdf} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold hover:text-primary"><FileText size={15} /> Brand Identity <ArrowUpRight size={13} /></a>}{project.github ? <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold hover:text-primary"><Github size={15} /> GitHub <ArrowUpRight size={13} /></a> : <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground" title="Link coming soon"><Github size={15} /> GitHub · Soon</span>}{project.demo ? <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold hover:text-primary"><ExternalLink size={15} /> {project.demoLabel ?? "Live Demo"} <ArrowUpRight size={13} /></a> : <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground" title="Link coming soon"><ExternalLink size={15} /> Demo · Soon</span>}</div></div></Reveal>)}</div></div></section>

      <section id="achievements" className="section"><div className="site-shell"><SectionTitle number="05" title="Beyond the code" subtitle="A few milestones that reflect how I learn, lead, and keep pushing forward." /><div className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">{achievements.map((item, i) => <Reveal key={item.title} delay={i * .06} className="min-h-[205px] bg-background p-6 sm:p-7"><p className="font-display text-5xl font-semibold tracking-tight text-primary">{item.value}</p><h3 className="mt-6 font-display text-lg font-semibold">{item.title}</h3><p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.detail}</p></Reveal>)}</div></div></section>

      <section id="education" className="section bg-subtle"><div className="site-shell"><SectionTitle number="06" title="Education" /><div className="max-w-[900px] border-t border-border">{education.map((entry, i) => <Reveal key={entry.degree} delay={i * .06} className="grid gap-2 border-b border-border py-7 sm:grid-cols-[1fr_auto] sm:gap-4"><div><h3 className="font-display text-xl font-semibold">{entry.degree}</h3><p className="mt-2 text-sm text-muted-foreground">{entry.school}</p></div><span className="font-mono text-xs text-primary sm:pt-2">{entry.year}</span></Reveal>)}</div></div></section>

      <section id="contact" className="section"><div className="site-shell"><div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-24"><div><SectionTitle number="07" title="Let's connect" /><Reveal><p className="section-intro">Have an idea, an opportunity, or just want to talk about building something interesting? I’d love to hear from you.</p><div className="mt-9 space-y-4"><a href={`mailto:${emailAddress}`} className="flex items-center gap-3 text-sm text-ink-soft hover:text-primary"><Mail size={17} className="text-primary" />{emailAddress}</a><a href="tel:+919936777036" className="flex items-center gap-3 text-sm text-ink-soft hover:text-primary"><Phone size={17} className="text-primary" />+91 9936777036</a></div><div className="mt-9"><Socials compact /></div></Reveal></div><Reveal className="glass-panel p-6 sm:p-8"><h3 className="font-display text-2xl font-semibold">Send a message<span className="text-primary">.</span></h3><p className="mt-2 text-sm text-muted-foreground">Your email app will open with the message ready to send.</p><form className="mt-7 space-y-5" onSubmit={sendMessage} noValidate><div className="grid gap-5 sm:grid-cols-2"><div><label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-ink-soft">Your name</label><input id="contact-name" className="field" placeholder="Your name" value={form.name} maxLength={100} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />{errors.name && <p id="name-error" className="mt-1 text-xs text-destructive">{errors.name}</p>}</div><div><label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-ink-soft">Email address</label><input id="contact-email" type="email" className="field" placeholder="you@example.com" value={form.email} maxLength={255} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />{errors.email && <p id="email-error" className="mt-1 text-xs text-destructive">{errors.email}</p>}</div></div><div><label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-ink-soft">Your message</label><textarea id="contact-message" className="field min-h-[142px] resize-y" placeholder="Tell me what’s on your mind..." value={form.message} maxLength={1000} onChange={(e) => setForm({ ...form, message: e.target.value })} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />{errors.message && <p id="message-error" className="mt-1 text-xs text-destructive">{errors.message}</p>}</div><Button type="submit" variant="hero" size="lg" className="w-full sm:w-auto">Prepare email <Send size={15} /></Button></form></Reveal></div></div></section>
    </main>
    <footer className="border-t border-border py-7"><div className="site-shell flex flex-wrap items-center justify-between gap-4"><a href="#home" className="font-display text-xl font-bold">KR<span className="text-primary">.</span></a><p className="font-mono text-[11px] text-muted-foreground">© 2026 Kaushik Roy. Built with curiosity.</p><a href="#home" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary">Back to top <ArrowUp size={14} /></a></div></footer>
    {showTop && <Button variant="outline" size="icon" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-6 right-6 z-40 h-10 w-10 bg-background shadow-lg" aria-label="Scroll to top" title="Scroll to top"><ArrowUp size={18} /></Button>}
  </div>;
}
