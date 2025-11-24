import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <section className="flex-1 flex items-center justify-center px-4 py-20 md:py-32">
        <div className="container mx-auto max-w-2xl text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              404
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Page Not Found
            </h2>
          </div>

          <p className="text-xl text-foreground/70 max-w-xl mx-auto">
            Oops! It looks like the page you're looking for doesn't exist. 
            This might have been moved or deleted.
          </p>

          <div className="bg-card border border-border rounded-2xl p-8 space-y-4">
            <p className="text-foreground/60 text-sm">
              Requested route: <code className="bg-muted px-2 py-1 rounded text-primary">{location.pathname}</code>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              to="/"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-secondary transition-colors font-semibold flex items-center justify-center gap-2"
            >
              <ArrowLeft size={20} />
              Back to Home
            </Link>
            <a
              href="mailto:brundaaishu@gmail.com"
              className="px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors font-semibold"
            >
              Report Issue
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default NotFound;
