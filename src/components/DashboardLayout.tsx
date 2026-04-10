import { ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useLang } from "@/contexts/LangContext";
import { Button } from "@/components/ui/button";
import { Leaf, LogOut, Globe } from "lucide-react";

interface Props {
  children: ReactNode;
  title: string;
  navItems: { label: string; href: string; icon: ReactNode }[];
}

const DashboardLayout = ({ children, title, navItems }: Props) => {
  const { user, logout } = useAuth();
  const { lang, toggleLang, t } = useLang();
  const nav = useNavigate();

  const handleLogout = () => { logout(); nav("/"); };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border p-4 flex flex-col">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-lg eco-gradient flex items-center justify-center">
            <Leaf className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-heading font-700 text-foreground">EcoSync AI</span>
        </div>
        <nav className="flex-1 space-y-1">
          {navItems.map((item, i) => (
            <Link key={i} to={item.href} className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-secondary hover:text-secondary-foreground transition-colors">
              {item.icon}
              {t(item.label)}
            </Link>
          ))}
        </nav>
        <div className="space-y-2 pt-4 border-t border-border">
          <Button variant="ghost" size="sm" className="w-full justify-start gap-2 text-muted-foreground" onClick={toggleLang}>
            <Globe className="w-4 h-4" />
            {lang === "en" ? "ಕನ್ನಡ" : "English"}
          </Button>
          <Button variant="ghost" size="sm" className="w-full justify-start gap-2 text-muted-foreground" onClick={handleLogout}>
            <LogOut className="w-4 h-4" />
            {t("Logout")}
          </Button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 overflow-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-heading font-700 text-foreground">{title}</h1>
          <p className="text-sm text-muted-foreground">{t("Welcome")}, {user?.name}</p>
        </div>
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
