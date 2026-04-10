import { Link } from "react-router-dom";
import { Leaf, FileText, Users, BarChart3, Shield, Globe, GraduationCap, Building2, Phone, MapPin, BookOpen, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLang } from "@/contexts/LangContext";

const departments = [
  { name: "Computer Science & Engineering", code: "CSE", students: 120 },
  { name: "Electronics & Communication", code: "ECE", students: 120 },
  { name: "Mechanical Engineering", code: "MECH", students: 120 },
  { name: "Civil Engineering", code: "CIVIL", students: 60 },
  { name: "Electrical & Electronics", code: "EEE", students: 60 },
];

const features = [
  { icon: FileText, title: "Paperless Workflows", desc: "Digitize attendance, marks, journals & bills with OCR-powered scanning." },
  { icon: Users, title: "Role-Based Access", desc: "Dashboards for Students, Teachers, HODs, Principal & Management." },
  { icon: BarChart3, title: "FINFLOW OCR Engine", desc: "Scan paper bills and auto-extract vendor, amount & GST data." },
  { icon: Shield, title: "GSTR Reports", desc: "Monthly GST returns and audit-ready financial reports." },
  { icon: Globe, title: "Kannada Support", desc: "Full Kannada language toggle across the entire platform." },
  { icon: Leaf, title: "Eco Impact Tracker", desc: "Track paper saved and carbon footprint reduction in real-time." },
];

const toppers = [
  { name: "Aisha Mujawar", dept: "CSE", cgpa: "9.1", placed: "TCS" },
  { name: "Priya Kulkarni", dept: "MECH", cgpa: "8.8", placed: "Wipro" },
  { name: "Rahul Kumar", dept: "CSE", cgpa: "8.4", placed: "Infosys" },
  { name: "Karthik Reddy", dept: "ECE", cgpa: "7.2", placed: "L&T" },
];

const Landing = () => {
  const { t, lang, toggleLang } = useLang();

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg eco-gradient flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-heading font-700 text-foreground text-lg leading-tight">KLS Vishveshwanatahrao Institute of Technology</h1>
              <p className="text-xs text-muted-foreground">Haliyal, Uttara Kannada – Affiliated to VTU, Karnataka</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={toggleLang} className="text-muted-foreground">
              <Globe className="w-4 h-4 mr-1" />
              {lang === "en" ? "ಕನ್ನಡ" : "English"}
            </Button>
            <Link to="/login">
              <Button size="sm" className="eco-gradient text-primary-foreground font-semibold">
                {t("Login")}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 eco-gradient opacity-5" />
        <div className="container mx-auto px-6 py-20 relative">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-6">
              <Leaf className="w-4 h-4" />
              {t("College ERP")} 
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-800 tracking-tight text-foreground mb-6">
              KLS VDIT <span className="text-primary">ECOSYNC AI</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-4 max-w-xl mx-auto">
             A comprehensive paperless ERP for KLS VDIT Haliyal  Managing attendance, marks, journals, accounting & audit digitally.
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              🌱 Zero paper waste • 📊 Real-time analytics • 🔒 Role-based secure access
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/login">
                <Button size="lg" className="eco-gradient text-primary-foreground font-semibold px-8 shadow-soft hover:opacity-90 transition-opacity">
                  {t("Login")} to ERP
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About College */}
      <section className="bg-secondary/50 py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-heading font-700 text-center text-foreground mb-8">About KLS VDIT Haliyal</h2>
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="text-muted-foreground leading-relaxed">
              KLS Vishveshwanathrao Institute of Technology, Haliyal is a premier engineering institution under the KLE Society, 
              affiliated to the Visvesvaraya Technological University (VTU), Government of Karnataka. 
              The institute offers engineering programmes in multiple engineering disciplines and is committed to 
              producing skilled professionals for industry and society.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <Card className="shadow-card text-center">
              <CardContent className="pt-6">
                <MapPin className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium text-foreground">Haliyal, Uttara Kannada</p>
                <p className="text-xs text-muted-foreground">Karnataka – 581329</p>
              </CardContent>
            </Card>
            <Card className="shadow-card text-center">
              <CardContent className="pt-6">
                <Phone className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium text-foreground">Contact</p>
                <p className="text-xs text-muted-foreground">08284-220345</p>
              </CardContent>
            </Card>
            <Card className="shadow-card text-center">
              <CardContent className="pt-6">
                <Building2 className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium text-foreground">Under KLE Society</p>
                <p className="text-xs text-muted-foreground">Estd. Belgaum</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-heading font-700 text-center text-foreground mb-8">Departments</h2>
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
          {departments.map((d, i) => (
            <Card key={i} className="shadow-card text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-lg eco-gradient mx-auto mb-3 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary-foreground" />
                </div>
                <p className="font-heading font-600 text-foreground text-sm">{d.code}</p>
                <p className="text-xs text-muted-foreground mt-1">{d.name}</p>
                <p className="text-xs text-primary font-medium mt-2">{d.students} Students</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-heading font-700 text-center text-foreground mb-12">EcoSync AI Features</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="p-6 rounded-xl bg-card shadow-card border border-border animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-10 h-10 rounded-lg eco-gradient flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-600 text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Toppers / Placements */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-heading font-700 text-center text-foreground mb-8">
            <Award className="w-7 h-7 inline-block mr-2 text-primary" />
            Placements & Toppers
          </h2>
          <div className="grid md:grid-cols-4 gap-4">
            {toppers.map((t, i) => (
              <Card key={i} className="shadow-card">
                <CardContent className="pt-6 text-center">
                  <div className="w-14 h-14 rounded-full eco-gradient mx-auto mb-3 flex items-center justify-center text-primary-foreground font-bold text-lg">
                    {t.name[0]}
                  </div>
                  <p className="font-medium text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.dept} – CGPA: {t.cgpa}</p>
                  <p className="text-xs text-primary font-medium mt-1">Placed at {t.placed}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="container mx-auto px-6 py-8 text-center text-muted-foreground text-sm">
          <p className="font-medium text-foreground mb-1">KLS Vishveshwanathrao Institute of Technology, Haliyal</p>
          <p>Uttara Kannada District, Karnataka – 581329</p>
          <p className="mt-3">© 2026 EcoSync AI – Paperless College ERP | Built with 🌱</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
