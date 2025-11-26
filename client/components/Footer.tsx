import { Mail, Phone, Linkedin, Github } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-tertiary text-tertiary-foreground py-6">
      <div className="container mx-auto px-4">
        
        {/* Flex row: Left = copyright, Right = connect */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Right side */}
          <div className="flex items-center gap-4">
            <h4 className="font-semibold text-lg">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com/Brunda031003"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>

              <a
                href="https://linkedin.com/in/brunda-n"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>

              <a
                href="mailto:brundaaishu@gmail.com"
                className="hover:text-primary transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>

              <a
                href="tel:8792651897"
                className="hover:text-primary transition-colors"
                aria-label="Phone"
              >
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Left side */}
          <p className="text-tertiary-foreground/60 text-sm md:text-base">
            &copy; 2025 Brunda N. All rights reserved.
          </p>

          

        </div>
      </div>
    </footer>
  );
};
