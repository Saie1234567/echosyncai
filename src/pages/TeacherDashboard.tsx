import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BarChart3, ClipboardCheck, BookOpen, FileCheck, Users, Search } from "lucide-react";
import { useLang } from "@/contexts/LangContext";
import { useAuth, StudentRecord } from "@/contexts/AuthContext";

const TeacherDashboard = () => {
  const { t } = useLang();
  const { user, allStudents } = useAuth();
  const [attendance, setAttendance] = useState<Record<string, boolean>>({});
  const [marks, setMarks] = useState<Record<string, string>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null);
  const [attendanceSubmitted, setAttendanceSubmitted] = useState(false);

  // Filter students by teacher's department (or show all for principal/hod)
  const deptStudents = user?.role === "principal"
    ? allStudents
    : allStudents.filter(s => s.department === user?.department);

  const filteredStudents = deptStudents.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.usn.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const navItems = [
    { label: "Dashboard", href: "/teacher", icon: <BarChart3 className="w-4 h-4" /> },
    { label: "Attendance", href: "/teacher", icon: <ClipboardCheck className="w-4 h-4" /> },
    { label: "Marks", href: "/teacher", icon: <BookOpen className="w-4 h-4" /> },
    { label: "Assignments", href: "/teacher", icon: <FileCheck className="w-4 h-4" /> },
  ];

  const roleLabel = user?.role === "principal" ? "Principal" : user?.role === "hod" ? `HOD – ${user?.department}` : t("Teacher");

  return (
    <DashboardLayout title={`${roleLabel} ${t("Dashboard")}`} navItems={navItems}>
      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg eco-gradient flex items-center justify-center">
                <Users className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Students</p>
                <p className="text-2xl font-heading font-700 text-foreground">{deptStudents.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <FileCheck className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Department</p>
                <p className="text-2xl font-heading font-700 text-foreground">{user?.department || "All"}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Today's Attendance</p>
                <p className="text-lg font-heading font-600 text-primary">
                  {attendanceSubmitted ? "Submitted ✓" : "Not Taken"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Student Search & History */}
      <Card className="shadow-card mb-6">
        <CardHeader>
          <CardTitle className="font-heading flex items-center gap-2">
            <Search className="w-5 h-5 text-primary" />
            Student Search & History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Input
            placeholder="Search by USN or Name..."
            value={searchQuery}
            onChange={e => { setSearchQuery(e.target.value); setSelectedStudent(null); }}
            className="mb-4"
          />
          {searchQuery && (
            <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
              {filteredStudents.map(s => (
                <div
                  key={s.usn}
                  onClick={() => setSelectedStudent(s)}
                  className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedStudent?.usn === s.usn ? "border-primary bg-primary/5" : "border-border hover:bg-secondary/50"
                  }`}
                >
                  <div>
                    <p className="font-medium text-foreground text-sm">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.usn} • {s.department} • Sem {s.semester}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">CGPA: {s.cgpa}</p>
                    <p className={`text-xs ${s.feeStatus === "Paid" ? "text-primary" : "text-destructive"}`}>Fee: {s.feeStatus}</p>
                  </div>
                </div>
              ))}
              {filteredStudents.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4">No students found</p>
              )}
            </div>
          )}

          {selectedStudent && (
            <div className="mt-4 p-4 rounded-lg bg-secondary/50 border border-border">
              <h4 className="font-heading font-600 text-foreground mb-3">
                📋 {selectedStudent.name} ({selectedStudent.usn})
              </h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Attendance</p>
                  {selectedStudent.attendance.map((a, i) => (
                    <div key={i} className="flex justify-between text-sm py-1">
                      <span className="text-foreground">{a.subject}</span>
                      <span className={`font-medium ${(a.present/a.total*100) >= 75 ? "text-primary" : "text-destructive"}`}>
                        {(a.present/a.total*100).toFixed(1)}%
                      </span>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Marks</p>
                  {selectedStudent.marks.map((m, i) => (
                    <div key={i} className="flex justify-between text-sm py-1">
                      <span className="text-foreground">{m.subject}</span>
                      <span className="font-medium text-foreground">{m.total}/100</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Digital Register - Attendance */}
      <Card className="shadow-card mb-6">
        <CardHeader><CardTitle className="font-heading">{t("Attendance")} – Digital Register</CardTitle></CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 text-muted-foreground font-medium">USN</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Name</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Dept</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Present</th>
              </tr>
            </thead>
            <tbody>
              {deptStudents.map(s => (
                <tr key={s.usn} className="border-b border-border/50">
                  <td className="py-2 text-foreground">{s.usn}</td>
                  <td className="py-2 text-foreground">{s.name}</td>
                  <td className="py-2 text-muted-foreground">{s.department}</td>
                  <td className="py-2">
                    <input
                      type="checkbox"
                      checked={attendance[s.usn] || false}
                      onChange={e => setAttendance(prev => ({ ...prev, [s.usn]: e.target.checked }))}
                      className="w-4 h-4 accent-primary"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Button
            className="mt-4 eco-gradient text-primary-foreground"
            size="sm"
            onClick={() => setAttendanceSubmitted(true)}
          >
            Submit Attendance
          </Button>
        </CardContent>
      </Card>

      {/* Marks Entry */}
      <Card className="shadow-card mb-6">
        <CardHeader><CardTitle className="font-heading">{t("Marks")} Entry</CardTitle></CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 text-muted-foreground font-medium">USN</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Name</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Marks (out of 100)</th>
              </tr>
            </thead>
            <tbody>
              {deptStudents.map(s => (
                <tr key={s.usn} className="border-b border-border/50">
                  <td className="py-2 text-foreground">{s.usn}</td>
                  <td className="py-2 text-foreground">{s.name}</td>
                  <td className="py-2">
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      className="w-24"
                      value={marks[s.usn] || ""}
                      onChange={e => setMarks(prev => ({ ...prev, [s.usn]: e.target.value }))}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Button className="mt-4 eco-gradient text-primary-foreground" size="sm">Save Marks</Button>
        </CardContent>
      </Card>

      {/* Assignment Evaluator */}
      <Card className="shadow-card">
        <CardHeader><CardTitle className="font-heading">Assignment Evaluator</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {deptStudents.slice(0, 3).map((s, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 border border-border">
                <div>
                  <span className="text-sm text-foreground">{s.name} – {s.usn}</span>
                  <p className="text-xs text-muted-foreground">Lab Assignment #{i + 1}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">View</Button>
                  <Button size="sm" className="eco-gradient text-primary-foreground">Grade</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default TeacherDashboard;
