import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, GraduationCap, Briefcase, Users, ArrowRight, CheckCircle2 } from "lucide-react";

const features = [
  "Daily & weekly activity logging",
  "File upload & documentation",
  "Real-time supervisor feedback",
  "Automated report generation",
  "Progress tracking & analytics",
  "Multi-role collaboration",
];

const roles = [
  {
    title: "Student",
    description: "Log daily activities, upload documents, and receive feedback from supervisors",
    icon: <GraduationCap className="h-8 w-8" />,
    href: "/student",
    color: "from-primary to-accent",
  },
  {
    title: "Company Supervisor",
    description: "Review student logs, approve entries, and submit evaluations",
    icon: <Briefcase className="h-8 w-8" />,
    href: "/supervisor",
    color: "from-accent to-success",
  },
  {
    title: "Academic Lecturer",
    description: "Monitor student progress, provide feedback, and export reports",
    icon: <Users className="h-8 w-8" />,
    href: "/lecturer",
    color: "from-primary to-warning",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen gradient-hero">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold">SALS</h1>
              <p className="text-xs text-muted-foreground">Smart Attachment Log System</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#roles" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Portals
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            Streamline Your Industrial Attachment
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Smart Attachment{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Log System</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            A comprehensive platform for students, supervisors, and lecturers to manage
            industrial attachment logs, evaluations, and reports seamlessly.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button variant="hero" size="xl" asChild>
              <a href="#roles">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <a href="#features">Learn More</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              SALS provides all the tools necessary for a smooth industrial attachment experience
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={feature}
                className="flex items-center gap-3 p-4 rounded-xl bg-background border animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />
                <span className="font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Selection */}
      <section id="roles" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Choose Your Portal
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Select your role to access the appropriate dashboard and features
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {roles.map((role, index) => (
              <Link key={role.title} to={role.href}>
                <Card
                  className="h-full cursor-pointer group animate-fade-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center text-primary-foreground mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      {role.icon}
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {role.title}
                    </CardTitle>
                    <CardDescription>{role.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="group-hover:bg-primary/10">
                      Enter Portal
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 bg-card">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Smart Attachment Log System (SALS). Developed by{" "}
            <span className="font-semibold text-foreground">Panashe Chivhanga</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
