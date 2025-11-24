import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Award, Briefcase, User } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                About Me
              </h1>
              <p className="text-xl text-foreground/70">
                A passionate developer building innovative solutions
              </p>
            </div>

            <div className="prose prose-invert max-w-none space-y-8">
              <div className="bg-card border border-border rounded-2xl p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                    <User className="text-primary" size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Who I Am</h3>
                    <p className="text-foreground/70 text-lg leading-relaxed">
                      I'm a B.Tech student in Information Science Engineering at REVA University (2022-2026) 
                      with a passion for full-stack web development. I love creating beautiful, functional web 
                      applications that solve real-world problems.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-secondary/10 rounded-lg flex-shrink-0">
                    <Briefcase className="text-secondary" size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Experience</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-lg">Web Developer Intern at Vision Astra</h4>
                        <p className="text-foreground/60 text-sm mb-2">February 2025 - April 2025</p>
                        <p className="text-foreground/70">
                          Contributed to the company website by developing the Jobs and About Us sections, 
                          working on both frontend and backend using HTML, CSS, and JavaScript.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-tertiary/10 rounded-lg flex-shrink-0">
                    <Award className="text-tertiary" size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Achievements</h3>
                    <ul className="space-y-2 text-foreground/70">
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                        Vice President, Student Council of REVA University
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                        Technical Head, Google Women Techmakers
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                        Led SheCodes International Hackathon with 2000+ website views
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                        Oracle Cloud Infrastructure Certified
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 rounded-2xl p-8 space-y-6">
                <h3 className="text-2xl font-bold">Education</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-lg">B.Tech in Information Science Engineering</h4>
                    <p className="text-foreground/60 text-sm">REVA University, Bengaluru</p>
                    <p className="text-foreground/70">2022 - 2026 | CGPA: 8.54</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">High School</h4>
                    <p className="text-foreground/60 text-sm">Kendriya Vidyalaya RWF</p>
                    <p className="text-foreground/70">2019 - 2021 | Percentage: 85%</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center pt-8">
              <a
                href="mailto:brundaaishu@gmail.com"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors font-semibold"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
