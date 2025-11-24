import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Code, Zap, Award, Briefcase } from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code,
    skills: ["Java", "Python", "JavaScript", "MySQL"],
    color: "primary",
  },
  {
    title: "Frameworks & Libraries",
    icon: Zap,
    skills: ["ReactJS", "Node.js", "HTML5", "CSS3", "Bootstrap"],
    color: "secondary",
  },
  {
    title: "Tools & Technologies",
    icon: Briefcase,
    skills: ["Git", "GitHub", "Agile", "Vite", "Tailwind CSS", "Netlify"],
    color: "tertiary",
  },
  {
    title: "Soft Skills",
    icon: Award,
    skills: ["Leadership", "Communication", "Problem Solving", "Time Management", "Team Collaboration", "Quick Learner"],
    color: "primary",
  },
];

const certifications = [
  "Oracle Cloud Infrastructure AI Foundations Associate",
  "Oracle Cloud Infrastructure Foundation",
  "Oracle Cloud Infrastructure Architect",
];

export default function Skills() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="space-y-4 mb-16">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Skills & Expertise
            </h1>
            <p className="text-xl text-foreground/70">
              Technologies and competencies I've mastered
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, idx) => {
              const Icon = category.icon;
              const colorClass = {
                primary: "text-primary",
                secondary: "text-secondary",
                tertiary: "text-tertiary",
              }[category.color];

              const bgClass = {
                primary: "bg-primary/10",
                secondary: "bg-secondary/10",
                tertiary: "bg-tertiary/10",
              }[category.color];

              const badgeBgClass = {
                primary: "bg-primary/20 text-primary",
                secondary: "bg-secondary/20 text-secondary",
                tertiary: "bg-tertiary/20 text-tertiary",
              }[category.color];

              return (
                <div
                  key={idx}
                  className="bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 ${bgClass} rounded-lg`}>
                      <Icon className={colorClass} size={28} />
                    </div>
                    <h3 className="text-2xl font-bold">{category.title}</h3>
                  </div>
                  <div className="space-y-3">
                    {category.skills.map((skill, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${colorClass}`}></div>
                        <span className="text-foreground/80">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-8">Certifications</h2>
            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-4 bg-background/50 rounded-lg border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="w-3 h-3 rounded-full bg-primary flex-shrink-0"></div>
                  <span className="text-foreground/80">{cert}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center">
            <a
              href="mailto:brundaaishu@gmail.com"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors font-semibold"
            >
              Discuss Your Project
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
