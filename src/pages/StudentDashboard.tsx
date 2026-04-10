import { useRef } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, ClipboardCheck, DollarSign, Upload, BarChart3 } from "lucide-react";
import { useLang } from "@/contexts/LangContext";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";

const StudentDashboard = () => {
  const { t } = useLang();
  const { user, allStudents } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  // Find current student's data by USN
  const studentData = allStudents.find(s => s.usn === user?.usn);

  if (!studentData) {
    return (
      <DashboardLayout title={`${t("Student")} ${t("Dashboard")}`} navItems={[]}>
        <p className="text-muted-foreground">Student data not found.</p>
      </DashboardLayout>
    );
  }

  const avgAttendance = (studentData.attendance.reduce((sum, a) => sum + (a.present / a.total), 0) / studentData.attendance.length * 100).toFixed(1);

  const navItems = [
    { label: "Dashboard", href: "/student", icon: <BarChart3 className="w-4 h-4" /> },
    { label: "Attendance", href: "/student", icon: <ClipboardCheck className="w-4 h-4" /> },
    { label: "Marks", href: "/student", icon: <BookOpen className="w-4 h-4" /> },
    { label: "Journals", href: "/student", icon: <Upload className="w-4 h-4" /> },
    { label: "Fee Status", href: "/student", icon: <DollarSign className="w-4 h-4" /> },
  ];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file.name);
    }
  };

  return (
    <DashboardLayout title={`${t("Student")} ${t("Dashboard")} – ${studentData.usn}`} navItems={navItems}>
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg eco-gradient flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t("Attendance")}</p>
                <p className="text-2xl font-heading font-700 text-foreground">{avgAttendance}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">CGPA</p>
                <p className="text-2xl font-heading font-700 text-foreground">{studentData.cgpa}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t("Fee Status")}</p>
                <p className={`text-lg font-heading font-600 ${studentData.feeStatus === "Paid" ? "text-primary" : "text-destructive"}`}>
                  {studentData.feeStatus} {studentData.feeStatus === "Paid" ? "✓" : "⚠"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Semester</p>
            <p className="text-2xl font-heading font-700 text-foreground">{studentData.semester}</p>
            <p className="text-xs text-muted-foreground">{studentData.department}</p>
          </CardContent>
        </Card>
      </div>

      {/* Attendance Table */}
      <Card className="shadow-card mb-6">
        <CardHeader><CardTitle className="font-heading">{t("Attendance")}</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 text-muted-foreground font-medium">Subject</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Present</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Total</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">%</th>
                </tr>
              </thead>
              <tbody>
                {studentData.attendance.map((r, i) => (
                  <tr key={i} className="border-b border-border/50">
                    <td className="py-2 text-foreground">{r.subject}</td>
                    <td className="py-2 text-foreground">{r.present}</td>
                    <td className="py-2 text-foreground">{r.total}</td>
                    <td className="py-2">
                      <span className={`font-medium ${(r.present/r.total*100) >= 75 ? "text-primary" : "text-destructive"}`}>
                        {(r.present/r.total*100).toFixed(1)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Marks Table */}
      <Card className="shadow-card mb-6">
        <CardHeader><CardTitle className="font-heading">{t("Marks")}</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 text-muted-foreground font-medium">Subject</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Internal</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">External</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Total</th>
                </tr>
              </thead>
              <tbody>
                {studentData.marks.map((r, i) => (
                  <tr key={i} className="border-b border-border/50">
                    <td className="py-2 text-foreground">{r.subject}</td>
                    <td className="py-2 text-foreground">{r.internal}/25</td>
                    <td className="py-2 text-foreground">{r.external}/75</td>
                    <td className="py-2 font-medium text-foreground">{r.total}/100</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Journal Upload */}
      <Card className="shadow-card">
        <CardHeader><CardTitle className="font-heading">{t("Upload")} {t("Journals")}</CardTitle></CardHeader>
        <CardContent>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,.jpg,.png"
            className="hidden"
            onChange={handleFileSelect}
          />
          <div
            className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-8 h-8 mx-auto mb-3 text-muted-foreground" />
            <p className="text-sm text-muted-foreground mb-3">Click to browse or drag & drop your journal PDF</p>
            <Button variant="outline" size="sm" type="button" onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}>
              Choose File
            </Button>
          </div>
          {uploadedFile && (
            <div className="mt-3 p-3 rounded-lg bg-secondary/50 border border-primary/20">
              <p className="text-sm text-foreground">📄 Uploaded: <span className="font-medium">{uploadedFile}</span></p>
            </div>
          )}
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default StudentDashboard;
