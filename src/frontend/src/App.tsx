import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const NAV_ITEMS = ["Home", "About", "Skills", "Projects", "Contact"];

const SKILLS = [
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "AWS",
  "Docker",
  "UI/UX Design",
  "PostgreSQL",
  "MongoDB",
  "GraphQL",
  "Next.js",
  "Kubernetes",
];

const PROJECTS = [
  {
    icon: "☁️",
    title: "CloudSync Pro",
    desc: "Enterprise cloud file synchronization with real-time conflict resolution and end-to-end encryption.",
    tags: ["React", "Node.js", "AWS"],
    color: "from-blue-500/20 to-cyan-500/10",
  },
  {
    icon: "🎨",
    title: "DesignFlow",
    desc: "Collaborative UI design and prototyping tool with multiplayer cursors and component libraries.",
    tags: ["TypeScript", "WebGL", "GraphQL"],
    color: "from-purple-500/20 to-pink-500/10",
  },
  {
    icon: "📊",
    title: "DataPulse",
    desc: "Real-time analytics dashboard for e-commerce with customisable widgets and revenue forecasting.",
    tags: ["Python", "PostgreSQL", "D3.js"],
    color: "from-emerald-500/20 to-teal-500/10",
  },
  {
    icon: "🔐",
    title: "NexusAuth",
    desc: "Zero-trust authentication microservice with JWT rotation, RBAC, and OAuth2/SAML integration.",
    tags: ["Node.js", "Docker", "Kubernetes"],
    color: "from-orange-500/20 to-amber-500/10",
  },
];

function FadeInSection({
  children,
  delay = 0,
}: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function FloatingBlobs() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
    >
      <motion.div
        className="blob"
        style={{
          width: 600,
          height: 600,
          background: "#1B2F66",
          top: "-10%",
          left: "-10%",
        }}
        animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
        transition={{
          duration: 18,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="blob"
        style={{
          width: 500,
          height: 500,
          background: "#3B1B6A",
          top: "5%",
          right: "-8%",
        }}
        animate={{ x: [0, -50, 30, 0], y: [0, 40, -20, 0] }}
        transition={{
          duration: 22,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 2,
        }}
      />
      <motion.div
        className="blob"
        style={{
          width: 400,
          height: 400,
          background: "#60A5FA",
          top: "35%",
          left: "20%",
        }}
        animate={{ x: [0, 60, -30, 0], y: [0, -50, 30, 0] }}
        transition={{
          duration: 25,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 4,
        }}
      />
      <motion.div
        className="blob"
        style={{
          width: 450,
          height: 450,
          background: "#7C3AED",
          top: "55%",
          right: "10%",
        }}
        animate={{ x: [0, -40, 60, 0], y: [0, 50, -40, 0] }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.div
        className="blob"
        style={{
          width: 350,
          height: 350,
          background: "#0B1230",
          bottom: "5%",
          left: "40%",
        }}
        animate={{ x: [0, 30, -50, 0], y: [0, -30, 40, 0] }}
        transition={{
          duration: 28,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 6,
        }}
      />
    </div>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState("Home");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeProject, setActiveProject] = useState(0);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 4000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="portfolio-bg min-h-screen text-[#E8ECF3] font-sans">
      <FloatingBlobs />

      {/* NAV */}
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
        <nav
          className="glass-nav flex items-center gap-2 px-4 py-2 w-full max-w-3xl"
          data-ocid="nav.panel"
        >
          <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm mr-2">
            SM
          </div>
          <div className="flex-1 flex items-center justify-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                type="button"
                key={item}
                data-ocid={`nav.${item.toLowerCase()}.button`}
                onClick={() => scrollTo(item)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeNav === item
                    ? "bg-white/15 text-white"
                    : "text-[#A9B2C3] hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="pill-btn-primary flex-shrink-0 ml-2"
            data-ocid="nav.hire_me.button"
            onClick={() => scrollTo("Contact")}
          >
            Hire Me
          </button>
        </nav>
      </header>

      <main style={{ position: "relative", zIndex: 1 }}>
        {/* HERO */}
        <section
          id="home"
          className="min-h-screen flex items-center pt-24 pb-16 px-6"
        >
          <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
                  style={{
                    background: "rgba(96,165,250,0.12)",
                    border: "1px solid rgba(96,165,250,0.25)",
                  }}
                >
                  <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                  <span className="text-blue-300 text-xs font-medium">
                    Available for new opportunities
                  </span>
                </div>
                <h1 className="font-display text-5xl lg:text-6xl font-bold leading-tight mb-4">
                  Sp.{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    Muthuselvan
                  </span>
                </h1>
                <p className="text-lg font-semibold text-[#A9B2C3] mb-3">
                  Senior Full-Stack Engineer &amp; Digital Architect
                </p>
                <p className="text-[#A9B2C3] text-sm leading-relaxed mb-8 max-w-md">
                  Crafting scalable digital experiences with precision and
                  creativity. 8+ years building robust web applications across
                  the full stack.
                </p>
                <div className="flex items-center gap-3 flex-wrap">
                  <button
                    type="button"
                    className="pill-btn-primary"
                    data-ocid="hero.view_projects.button"
                    onClick={() => scrollTo("Projects")}
                  >
                    View Projects
                  </button>
                  <button
                    type="button"
                    className="pill-btn-outline"
                    data-ocid="hero.contact.button"
                    onClick={() => scrollTo("Contact")}
                  >
                    Get in Touch
                  </button>
                </div>
                <div className="flex gap-8 mt-10">
                  {(
                    [
                      ["8+", "Years Exp."],
                      ["40+", "Projects"],
                      ["15+", "Happy Clients"],
                    ] as [string, string][]
                  ).map(([num, label]) => (
                    <div key={label}>
                      <div className="text-2xl font-bold font-display text-white">
                        {num}
                      </div>
                      <div className="text-xs text-[#A9B2C3] mt-0.5">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.9,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex justify-center"
            >
              <div className="glass-card p-8 flex flex-col items-center gap-4 w-72">
                <div
                  className="w-36 h-36 rounded-2xl flex items-center justify-center text-5xl font-bold font-display text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, #1B2F66 0%, #3B1B6A 60%, #60A5FA 100%)",
                    boxShadow: "0 0 40px rgba(96,165,250,0.3)",
                  }}
                >
                  SM
                </div>
                <div className="text-center">
                  <div className="font-semibold text-white text-lg">
                    Sp. Muthuselvan
                  </div>
                  <div className="text-[#A9B2C3] text-xs mt-1">
                    Senior Full-Stack Engineer
                  </div>
                </div>
                <div className="flex gap-2 flex-wrap justify-center">
                  {["React", "TypeScript", "AWS"].map((s) => (
                    <span key={s} className="skill-pill">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="w-full pt-3 border-t border-white/10 flex justify-around text-center">
                  {(
                    [
                      ["8+", "Years"],
                      ["40+", "Projects"],
                      ["15+", "Clients"],
                    ] as [string, string][]
                  ).map(([n, l]) => (
                    <div key={l}>
                      <div className="text-white font-bold">{n}</div>
                      <div className="text-[#A9B2C3] text-xs">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT + SKILLS */}
        <section id="about" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <FadeInSection>
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl font-bold text-white mb-2">
                  About &amp; Skills
                </h2>
                <p className="text-[#A9B2C3] text-sm">
                  My background and technical toolkit
                </p>
              </div>
            </FadeInSection>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <FadeInSection delay={0.1}>
                <div className="glass-card p-8 h-full">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/30 to-purple-500/30 flex items-center justify-center text-xl">
                      👤
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">
                      About Me
                    </h3>
                  </div>
                  <p className="text-[#A9B2C3] text-sm leading-relaxed mb-4">
                    With 8+ years building robust web applications, I'm
                    passionate about clean code, performance, and crafting
                    exceptional user experiences. I've led engineering teams
                    across startups and enterprises, delivering complex products
                    from concept to production.
                  </p>
                  <p className="text-[#A9B2C3] text-sm leading-relaxed mb-6">
                    My expertise spans full-stack development, cloud
                    architecture, and product design. I thrive at the
                    intersection of engineering and creativity, turning complex
                    requirements into elegant, scalable solutions.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {(
                      [
                        ["🌍", "Location", "Chennai, India"],
                        ["💼", "Status", "Open to Offers"],
                        ["🎓", "Degree", "B.Tech CS"],
                        ["⚡", "Focus", "Full-Stack & Cloud"],
                      ] as [string, string, string][]
                    ).map(([icon, label, val]) => (
                      <div key={label} className="flex items-start gap-2">
                        <span className="text-base mt-0.5">{icon}</span>
                        <div>
                          <div className="text-[#A9B2C3] text-xs">{label}</div>
                          <div className="text-white text-xs font-medium">
                            {val}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeInSection>
              <FadeInSection delay={0.2}>
                <div className="glass-card p-8 h-full" id="skills">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/30 to-blue-500/30 flex items-center justify-center text-xl">
                      🛠️
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Technical Skills
                    </h3>
                  </div>
                  <p className="text-[#A9B2C3] text-xs mb-5">
                    Technologies and tools I work with professionally
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SKILLS.map((skill, i) => (
                      <motion.span
                        key={skill}
                        className="skill-pill cursor-default"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: i * 0.05 }}
                        whileHover={{ scale: 1.05 }}
                        data-ocid={`skills.item.${i + 1}`}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {(
                      [
                        ["Frontend", 92],
                        ["Backend", 88],
                        ["Cloud/DevOps", 80],
                        ["UI/UX", 75],
                      ] as [string, number][]
                    ).map(([label, pct]) => (
                      <div key={label}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-[#A9B2C3]">{label}</span>
                          <span className="text-white">{pct}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-blue-400 to-purple-400"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${pct}%` }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1.2,
                              ease: "easeOut",
                              delay: 0.3,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeInSection>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <FadeInSection>
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl font-bold text-white mb-2">
                  Featured Projects
                </h2>
                <p className="text-[#A9B2C3] text-sm">
                  A selection of my most impactful work
                </p>
              </div>
            </FadeInSection>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
              data-ocid="projects.list"
            >
              {PROJECTS.map((proj, i) => (
                <FadeInSection key={proj.title} delay={i * 0.1}>
                  <motion.div
                    className="glass-card p-6 flex flex-col gap-4 h-full cursor-pointer"
                    whileHover={{
                      y: -6,
                      boxShadow: "0 20px 48px rgba(0,0,0,0.4)",
                    }}
                    onClick={() => setActiveProject(i)}
                    data-ocid={`projects.item.${i + 1}`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${proj.color} flex items-center justify-center text-2xl`}
                    >
                      {proj.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display font-bold text-white text-base mb-1">
                        {proj.title}
                      </h3>
                      <p className="text-[#A9B2C3] text-xs leading-relaxed">
                        {proj.desc}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tags.map((tag) => (
                        <span key={tag} className="tag-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="pill-btn-outline text-xs py-1.5"
                      data-ocid={`projects.view_live.button.${i + 1}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      View Live →
                    </button>
                  </motion.div>
                </FadeInSection>
              ))}
            </div>
            <div className="flex justify-center gap-2 mt-8">
              {PROJECTS.map((proj2, i) => (
                <button
                  type="button"
                  key={proj2.title}
                  onClick={() => setActiveProject(i)}
                  data-ocid={`projects.pagination.button.${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    activeProject === i
                      ? "w-6 h-2.5 bg-blue-400"
                      : "w-2.5 h-2.5 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <FadeInSection>
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl font-bold text-white mb-2">
                  Get In Touch
                </h2>
                <p className="text-[#A9B2C3] text-sm">
                  Let&apos;s build something amazing together
                </p>
              </div>
            </FadeInSection>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <FadeInSection delay={0.1}>
                <div className="flex flex-col gap-5 h-full">
                  <div className="glass-card p-7">
                    <div className="text-3xl text-blue-400 mb-3">&ldquo;</div>
                    <p className="text-[#A9B2C3] text-sm leading-relaxed italic mb-4">
                      Muthuselvan delivered an extraordinary product — on time,
                      on budget, and well above our expectations. His technical
                      depth and attention to detail are truly remarkable.
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                        AK
                      </div>
                      <div>
                        <div className="text-white text-sm font-semibold">
                          Arjun Kumar
                        </div>
                        <div className="text-[#A9B2C3] text-xs">
                          CTO, TechVenture Inc.
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="glass-card p-7 flex-1">
                    <h4 className="font-display font-bold text-white text-sm mb-4">
                      Quick Links
                    </h4>
                    <div className="flex flex-col gap-2">
                      {NAV_ITEMS.map((item) => (
                        <button
                          type="button"
                          key={item}
                          onClick={() => scrollTo(item)}
                          data-ocid={`contact.quick_link.${item.toLowerCase()}.button`}
                          className="flex items-center gap-3 text-[#A9B2C3] hover:text-white transition-colors text-sm group"
                        >
                          <span
                            className="w-6 h-6 rounded-lg flex items-center justify-center transition-colors text-xs"
                            style={{ background: "rgba(255,255,255,0.05)" }}
                          >
                            →
                          </span>
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeInSection>
              <FadeInSection delay={0.2}>
                <div className="glass-card p-8">
                  <h4 className="font-display font-bold text-white text-lg mb-6">
                    Send a Message
                  </h4>
                  <AnimatePresence>
                    {formSubmitted && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mb-5 px-4 py-3 rounded-xl text-sm font-medium text-emerald-300"
                        style={{
                          background: "rgba(16,185,129,0.12)",
                          border: "1px solid rgba(16,185,129,0.25)",
                        }}
                        data-ocid="contact.success_state"
                      >
                        ✓ Message sent! I&apos;ll get back to you soon.
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                      <label
                        className="block text-xs text-[#A9B2C3] mb-1.5 font-medium"
                        htmlFor="contact-name"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        className="glass-input w-full px-4 py-2.5 text-sm"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, name: e.target.value }))
                        }
                        data-ocid="contact.name.input"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs text-[#A9B2C3] mb-1.5 font-medium"
                        htmlFor="contact-email"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        className="glass-input w-full px-4 py-2.5 text-sm"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, email: e.target.value }))
                        }
                        data-ocid="contact.email.input"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs text-[#A9B2C3] mb-1.5 font-medium"
                        htmlFor="contact-message"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={5}
                        className="glass-input w-full px-4 py-2.5 text-sm resize-none"
                        placeholder="Tell me about your project..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((p) => ({
                            ...p,
                            message: e.target.value,
                          }))
                        }
                        data-ocid="contact.message.textarea"
                      />
                    </div>
                    <button
                      type="submit"
                      className="pill-btn-primary w-full py-3 text-sm font-semibold mt-1"
                      data-ocid="contact.submit.button"
                    >
                      Send Message →
                    </button>
                  </form>
                </div>
              </FadeInSection>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        className="relative z-10 py-10 px-6"
        style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
            <div className="flex gap-5">
              {NAV_ITEMS.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => scrollTo(item)}
                  data-ocid={`footer.${item.toLowerCase()}.link`}
                  className="text-[#A9B2C3] hover:text-white text-sm transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              {(["LinkedIn", "GitHub", "Twitter"] as const).map((label) => (
                <a
                  key={label}
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  data-ocid={`footer.${label.toLowerCase()}.link`}
                  className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-[#A9B2C3] hover:text-white text-xs font-bold transition-all hover:scale-110"
                >
                  {label.slice(0, 2).toLowerCase()}
                </a>
              ))}
            </div>
            <button
              type="button"
              className="pill-btn-outline text-xs"
              data-ocid="footer.back_to_top.button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              ↑ Back to Top
            </button>
          </div>
          <div
            className="pt-5 text-center text-[#A9B2C3] text-xs"
            style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
          >
            © {new Date().getFullYear()} Sp. Muthuselvan. Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
