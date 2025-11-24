import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowRight, Code, Zap, Award, Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    title: "Phoenix - Event Production Website",
    description: "Full-stack promotional website for event production services. Built with React, NodeJS, Tailwind CSS, and Framer Motion.",
    technologies: ["React", "Node.js", "Tailwind CSS", "Framer Motion", "Netlify"],
    link: "https://phoenix-event-production.netlify.app/",
    highlight: true,
  },
  {
    title: "SheCodes Hackathon Registration",
    description: "International hackathon registration website with interactive features. Hosted on GitHub with 2000+ views.",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    link: "https://shecodes-hackathon.netlify.app/",
  },
  {
    title: "First Echo - Event Management",
    description: "Event management website featuring interactive video background, service highlights, and team profiles.",
    technologies: ["HTML", "CSS", "JavaScript", "WebM", "WebP"],
    link: "https://first-echo-events.netlify.app/",
  },
  {
    title: "Smart Resume Screening System",
    description: "AI-powered system for automated resume analysis and candidate ranking using NLP and Machine Learning.",
    technologies: ["Python", "NLP", "Machine Learning"],
    link: "https://github.com/Brunda031003/smart-resume-screening",
  },
];

const skills = {
  languages: ["Java", "Python", "JavaScript", "MySQL"],
  frameworks: ["ReactJS", "Node.js", "HTML", "CSS"],
  tools: ["Git", "GitHub", "Agile", "Vite"],
};

export default function Index() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:brundaaishu@gmail.com?subject=Portfolio Contact from ${formData.name}&body=${formData.message}%0D%0A%0D%0AFrom: ${formData.email}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-0 md:pt-32 md:pb-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-8 animate-slide-up">
              <div className="space-y-4">
                <div className="inline-block">
                  <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                    HI!
                  </span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent leading-tight">
                  I'm <br />BRUNDA.N
                </h1>
              </div>
              
              <p className="text-lg text-foreground/70 leading-relaxed max-w-xl">
                Building innovative web applications with React, Node.js, and modern web technologies. Currently pursuing B.Tech in Information Science Engineering at REVA University.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all font-semibold flex items-center gap-2"
                >
                  View My Work <ArrowRight size={20} />
                </a>
                <a
                  href="/Brunda.N_resume.pdf"
                  download="Brunda.N_resume.pdf"
                  className="px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors font-semibold"
                >
                  Download Resume
                </a>
              </div>

              <div className="flex gap-6 pt-4">
                <a
                  href="https://github.com/Brunda031003"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-muted hover:bg-primary/10 rounded-lg transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={24} className="text-primary" />
                </a>
                <a
                  href="https://linkedin.com/in/brunda-n"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-muted hover:bg-primary/10 rounded-lg transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={24} className="text-primary" />
                </a>
                <a
                  href="mailto:brundaaishu@gmail.com"
                  className="p-3 bg-muted hover:bg-primary/10 rounded-lg transition-colors"
                  aria-label="Email"
                >
                  <Mail size={24} className="text-primary" />
                </a>
              </div>
            </div>

            <div className="relative block">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-3xl blur-3xl opacity-30 animate-glow"></div>
              <div className="relative rounded-3xl overflow-hidden border-2 border-primary/40 shadow-2xl">
                <img
                  src="/my.jpg"
                  alt="Brunda N - Full-Stack Developer"
                  className="w-full h-[300px] md:h-[550px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary/5 to-secondary/5 border-y border-border">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary">4+</div>
              <p className="text-foreground/60">Major Projects</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-secondary">2025</div>
              <p className="text-foreground/60">Started Journey</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-tertiary">2000+</div>
              <p className="text-foreground/60">Website Views</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary">10+</div>
              <p className="text-foreground/60">Technologies</p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Education Section */}
      <section id="education" className="py-20 md:py-32 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">Education</h2>
            <p className="text-lg text-foreground/60 max-w-2xl">
              Academic background and achievements
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                  <Award className="text-primary" size={28} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    B.Tech in Information Science Engineering
                  </h3>
                  <p className="text-foreground/60 font-semibold mb-2">REVA University, Bengaluru</p>
                  <p className="text-foreground/70">2022 - 2026 | CGPA: 8.54</p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:border-secondary/30 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-secondary/10 rounded-lg flex-shrink-0">
                  <Award className="text-secondary" size={28} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    High School
                  </h3>
                  <p className="text-foreground/60 font-semibold mb-2">Kendriya Vidyalaya RWF</p>
                  <p className="text-foreground/70">2019 - 2021 | Percentage: 85%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="py-20 md:py-32 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">Featured Projects</h2>
            <p className="text-lg text-foreground/60 max-w-2xl">
              Showcasing my best work across different technologies and industries
            </p>
          </div>

          <div className="space-y-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className={`group rounded-2xl p-8 transition-all duration-300 ${
                  project.highlight
                    ? "bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 hover:border-primary/60"
                    : "bg-card border border-border hover:border-primary/30"
                } hover:shadow-xl`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                        {project.title}
                      </h3>
                      <p className="text-foreground/70 text-lg leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                    {project.highlight && (
                      <div className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold whitespace-nowrap">
                        Featured
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4">
                    <a
                      href={project.link}
                      className="inline-flex items-center gap-2 text-primary hover:text-secondary font-semibold transition-colors group-hover:gap-3"
                    >
                      View Project <ArrowRight size={20} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extracurricular Section */}
      <section id="extracurricular" className="py-20 md:py-32 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">Leadership & Extracurricular</h2>
            <p className="text-lg text-foreground/60 max-w-2xl">
              Active involvement in tech communities and student organizations
            </p>
          </div>

          <div className="space-y-6">
            <div className="group bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-all hover:shadow-lg">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Award className="text-primary" size={28} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-1">Vice President, Student Council</h3>
                  <p className="text-foreground/60 font-semibold">REVA University</p>
                  <p className="text-foreground/70 mt-2">Leading student initiatives and fostering a vibrant campus community</p>
                </div>
              </div>
            </div>

            <div className="group bg-card border border-border rounded-2xl p-8 hover:border-secondary/30 transition-all hover:shadow-lg">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-secondary/10 rounded-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Code className="text-secondary" size={28} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-1">Technical Head</h3>
                  <p className="text-foreground/60 font-semibold">Google Women Techmakers</p>
                  <p className="text-foreground/70 mt-2">Overseeing technical initiatives and organizing events for women in tech</p>
                </div>
              </div>
            </div>

            <div className="group bg-card border border-border rounded-2xl p-8 hover:border-tertiary/30 transition-all hover:shadow-lg">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-tertiary/10 rounded-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Zap className="text-tertiary" size={28} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-1">SheCodes Hackathon - Technical Lead</h3>
                  <p className="text-foreground/60 font-semibold">International Women-Centric Hackathon</p>
                  <p className="text-foreground/70 mt-2">Led the technical team overseeing website development and event execution, reaching 2000+ viewers</p>
                </div>
              </div>
            </div>

            <div className="group bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-all hover:shadow-lg">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Award className="text-primary" size={28} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-1">Social Media Manager</h3>
                  <p className="text-foreground/60 font-semibold">Xtremis</p>
                  <p className="text-foreground/70 mt-2">Managing digital presence and engaging with community members</p>
                </div>
              </div>
            </div>

            <div className="group bg-card border border-border rounded-2xl p-8 hover:border-secondary/30 transition-all hover:shadow-lg">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-secondary/10 rounded-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Code className="text-secondary" size={28} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-1">Event Management Coordinator</h3>
                  <p className="text-foreground/60 font-semibold">Google Developer Student Club</p>
                  <p className="text-foreground/70 mt-2">Planning and executing tech events and workshops for students</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="skills" className="py-20 md:py-32 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">Skills, Certifications & More</h2>
            <p className="text-lg text-foreground/60 max-w-2xl">
              Professional skills, certifications, and achievements
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Code className="text-primary" size={28} />
                </div>
                <h3 className="text-xl font-bold">Languages</h3>
              </div>
              <div className="space-y-3">
                {skills.languages.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span className="text-foreground/80">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-secondary/10 rounded-lg">
                  <Zap className="text-secondary" size={28} />
                </div>
                <h3 className="text-xl font-bold">Frameworks</h3>
              </div>
              <div className="space-y-3">
                {skills.frameworks.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-secondary"></div>
                    <span className="text-foreground/80">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-tertiary/10 rounded-lg">
                  <Award className="text-tertiary" size={28} />
                </div>
                <h3 className="text-xl font-bold">Tools & More</h3>
              </div>
              <div className="space-y-3">
                {skills.tools.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-tertiary"></div>
                    <span className="text-foreground/80">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6">Certifications</h3>
              <div className="space-y-4">
                <a
                  href="https://oracle.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-4 bg-background/50 rounded-lg hover:bg-primary/5 transition-colors border border-border hover:border-primary/30"
                >
                  <div className="w-3 h-3 rounded-full bg-primary flex-shrink-0 mt-1"></div>
                  <span className="text-foreground/80 hover:text-primary transition-colors">Oracle Cloud Infrastructure AI Foundations Associate</span>
                </a>
                <a
                  href="https://oracle.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-4 bg-background/50 rounded-lg hover:bg-primary/5 transition-colors border border-border hover:border-primary/30"
                >
                  <div className="w-3 h-3 rounded-full bg-primary flex-shrink-0 mt-1"></div>
                  <span className="text-foreground/80 hover:text-primary transition-colors">Oracle Cloud Infrastructure Foundation</span>
                </a>
                <a
                  href="https://oracle.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-4 bg-background/50 rounded-lg hover:bg-primary/5 transition-colors border border-border hover:border-primary/30"
                >
                  <div className="w-3 h-3 rounded-full bg-primary flex-shrink-0 mt-1"></div>
                  <span className="text-foreground/80 hover:text-primary transition-colors">Oracle Cloud Infrastructure Architect</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">Get In Touch</h2>
            <p className="text-xl text-foreground/70">
              Let's discuss your project and create something amazing together
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                    <Mail className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email</h3>
                    <a
                      href="mailto:brundaaishu@gmail.com"
                      className="text-primary hover:text-secondary transition-colors"
                    >
                      brundaaishu@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-secondary/10 rounded-lg flex-shrink-0">
                    <Phone className="text-secondary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Phone</h3>
                    <a
                      href="tel:+918792651897"
                      className="text-foreground/70 hover:text-primary transition-colors"
                    >
                      +91 8792651897
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-tertiary/10 rounded-lg flex-shrink-0">
                    <MapPin className="text-tertiary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Location</h3>
                    <p className="text-foreground/70">Bengaluru, India</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 rounded-2xl p-6 space-y-4">
                <h3 className="font-semibold text-lg">Connect On Social</h3>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/Brunda031003"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-background hover:bg-primary/10 rounded-lg transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="text-primary" size={24} />
                  </a>
                  <a
                    href="https://linkedin.com/in/brunda-n"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-background hover:bg-primary/10 rounded-lg transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="text-primary" size={24} />
                  </a>
                  <a
                    href="mailto:brundaaishu@gmail.com"
                    className="p-3 bg-background hover:bg-primary/10 rounded-lg transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="text-primary" size={24} />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card border border-border rounded-2xl p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all font-semibold"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 bg-gradient-to-r from-primary via-secondary to-tertiary">
        <div className="container mx-auto max-w-4xl text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Let's Create Something Amazing Together
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            I'm passionate about building web applications that make a difference. Let's discuss your project!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <a
              href="mailto:brundaaishu@gmail.com"
              className="px-8 py-4 bg-white text-primary rounded-lg hover:bg-primary-foreground transition-colors font-semibold text-center"
            >
              Send me an email
            </a>
            <a
              href="https://linkedin.com/in/brunda-n"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors font-semibold text-center"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
