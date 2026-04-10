import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import { useLang } from "@/contexts/LangContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf } from "lucide-react";

const Login = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const { t } = useLang();
  const nav = useNavigate();

  const roleRoutes: Record<UserRole, string> = {
    student: "/student",
    teacher: "/teacher",
    hod: "/teacher",
    principal: "/teacher",
    management: "/management",
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(identifier, password);
    if (success) {
      // We need to determine the role from the identifier
      // The auth context sets the user, so we read it after login
      // Use a small trick: try all matches
      const id = identifier.toLowerCase();
      let role: UserRole = "student";
      if (id.startsWith("2vd")) role = "student";
      else if (id.includes("hod")) role = "hod";
      else if (id.includes("principal")) role = "principal";
      else if (id.includes("admin")) role = "management";
      else role = "teacher";
      nav(roleRoutes[role]);
    } else {
      setError("Invalid credentials. Check demo accounts below.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="absolute inset-0 eco-gradient opacity-5" />
      <Card className="w-full max-w-md relative shadow-soft border-border">
        <CardHeader className="text-center">
          <div className="w-12 h-12 rounded-xl eco-gradient mx-auto mb-3 flex items-center justify-center">
            <Leaf className="w-6 h-6 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl font-heading">KLS VDIT – {t("Login")}</CardTitle>
          <p className="text-sm text-muted-foreground">EcoSync AI College ERP</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              placeholder="USN (e.g. 2VD21CS001) or Email"
              value={identifier}
              onChange={e => setIdentifier(e.target.value)}
              required
            />
            <Input
              placeholder="Password (DOB for students: YYYY-MM-DD)"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            {error && <p className="text-destructive text-sm">{error}</p>}
            <Button type="submit" className="w-full eco-gradient text-primary-foreground font-semibold">
              {t("Login")}
            </Button>
          </form>

          <div className="mt-6 p-4 rounded-lg bg-secondary text-sm space-y-2">
            <p className="font-semibold text-secondary-foreground mb-2">Demo Accounts:</p>
            <p className="font-medium text-muted-foreground">🎓 Students (USN + DOB as password):</p>
            <p className="text-muted-foreground pl-4">2VD21CS001 / 2003-05-15</p>
            <p className="text-muted-foreground pl-4">2VD21CS002 / 2003-08-22</p>
            <p className="font-medium text-muted-foreground mt-2">👩‍🏫 Teachers:</p>
            <p className="text-muted-foreground pl-4">sharma@klsvdit.edu / teacher123</p>
            <p className="font-medium text-muted-foreground mt-2">🏛️ HOD / Principal / Admin:</p>
            <p className="text-muted-foreground pl-4">hod_cse@klsvdit.edu / hod123</p>
            <p className="text-muted-foreground pl-4">principal@klsvdit.edu / principal123</p>
            <p className="text-muted-foreground pl-4">admin@klsvdit.edu / admin123</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
