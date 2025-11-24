import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowRight } from "lucide-react";

const projectList = [
  {
    title: "Phoenix - Event Production Website",
    description: "Full-stack promotional website for event production company. Features include service showcase, equipment gallery, and contact integration.",
    technologies: ["React", "Node.js", "Tailwind CSS", "Framer Motion", "Netlify"],
    year: "2024",
    link: "https://phoenix-event-production.netlify.app/",
  },
  {
    title: "SheCodes Hackathon Registration",
    description: "International hackathon registration platform that reached 2000+ viewers. Built with responsive design and smooth navigation.",
    technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    year: "2024",
    link: "https://shecodes-hackathon.netlify.app/",
  },
  {
    title: "First Echo - Event Management",
    description: "Event management website with interactive video background, service highlights, image gallery, and team profiles.",
    technologies: ["HTML", "CSS", "JavaScript", "WebM", "WebP"],
    year: "2023",
    link: "https://ngj14.github.io/FirstEcho/#section_1",
  },
  {
    title: "Smart Resume Screening System",
    description: "AI-powered recruitment tool that automatically extracts candidate information, matches skills with requirements, and ranks applicants.",
    technologies: ["Python", "NLP", "Machine Learning", "Data Processing"],
    year: "2024",
    link: "https://github.com/Brunda031003/smart-resume-screening",
  },
  {
    title: "Vision Astra Website",
    description: "Developed Jobs and About Us sections for company website. Contributed to both frontend and backend development.",
    technologies: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    link: "https://vision-astra.netlify.app/",
  },
];

export default function Projects() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-4 mb-16">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              My Projects
            </h1>
            <p className="text-xl text-foreground/70">
              Showcase of my work across different technologies and domains
            </p>
          </div>

          <div className="space-y-8">
            {projectList.map((project, idx) => (
              <div
                key={idx}
                className="group bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-all hover:shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                        {project.title}
                      </h3>
                      <p className="text-foreground/70 text-lg leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                    <span className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-semibold whitespace-nowrap">
                      {project.year}
                    </span>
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
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:text-secondary font-semibold transition-colors group-hover:gap-3"
                    >
                      View Project <ArrowRight size={20} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <a
              href="https://github.com/Brunda031003"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-tertiary text-tertiary-foreground rounded-lg hover:bg-tertiary/90 transition-colors font-semibold"
            >
              View All on GitHub
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
