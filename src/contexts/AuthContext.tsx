import React, { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "student" | "teacher" | "hod" | "principal" | "management";

export interface User {
  name: string;
  role: UserRole;
  email: string;
  usn?: string;
  department?: string;
}

interface AuthContextType {
  user: User | null;
  login: (identifier: string, password: string) => boolean;
  logout: () => void;
  allStudents: StudentRecord[];
  allTeachers: TeacherRecord[];
}

export interface StudentRecord {
  usn: string;
  name: string;
  dob: string; // YYYY-MM-DD (used as password)
  department: string;
  semester: number;
  attendance: { subject: string; present: number; total: number }[];
  marks: { subject: string; internal: number; external: number; total: number }[];
  feeStatus: "Paid" | "Pending" | "Partial";
  cgpa: number;
}

export interface TeacherRecord {
  id: string;
  name: string;
  email: string;
  password: string;
  department: string;
  subjects: string[];
}

const STUDENTS: StudentRecord[] = [
  {
    usn: "2VD21CS001", name: "Rahul Kumar", dob: "2003-05-15", department: "CSE", semester: 5,
    attendance: [
      { subject: "Data Structures", present: 42, total: 48 },
      { subject: "DBMS", present: 38, total: 45 },
      { subject: "OS", present: 44, total: 46 },
      { subject: "Maths-III", present: 35, total: 40 },
    ],
    marks: [
      { subject: "Data Structures", internal: 22, external: 58, total: 80 },
      { subject: "DBMS", internal: 18, external: 52, total: 70 },
      { subject: "OS", internal: 24, external: 62, total: 86 },
      { subject: "Maths-III", internal: 20, external: 55, total: 75 },
    ],
    feeStatus: "Paid", cgpa: 8.4,
  },
  {
    usn: "2VD21CS002", name: "Aisha Mujawar", dob: "2003-08-22", department: "CSE", semester: 5,
    attendance: [
      { subject: "Data Structures", present: 45, total: 48 },
      { subject: "DBMS", present: 42, total: 45 },
      { subject: "OS", present: 43, total: 46 },
      { subject: "Maths-III", present: 38, total: 40 },
    ],
    marks: [
      { subject: "Data Structures", internal: 24, external: 65, total: 89 },
      { subject: "DBMS", internal: 22, external: 60, total: 82 },
      { subject: "OS", internal: 23, external: 64, total: 87 },
      { subject: "Maths-III", internal: 21, external: 58, total: 79 },
    ],
    feeStatus: "Paid", cgpa: 9.1,
  },
  {
    usn: "2VD21EC003", name: "Karthik Reddy", dob: "2003-11-10", department: "ECE", semester: 5,
    attendance: [
      { subject: "Signals & Systems", present: 40, total: 48 },
      { subject: "Analog Circuits", present: 36, total: 45 },
      { subject: "Microprocessors", present: 42, total: 46 },
      { subject: "EMF Theory", present: 33, total: 40 },
    ],
    marks: [
      { subject: "Signals & Systems", internal: 20, external: 50, total: 70 },
      { subject: "Analog Circuits", internal: 17, external: 48, total: 65 },
      { subject: "Microprocessors", internal: 22, external: 55, total: 77 },
      { subject: "EMF Theory", internal: 19, external: 52, total: 71 },
    ],
    feeStatus: "Pending", cgpa: 7.2,
  },
  {
    usn: "2VD21ME004", name: "Priya Kulkarni", dob: "2004-01-25", department: "MECH", semester: 3,
    attendance: [
      { subject: "Thermodynamics", present: 44, total: 48 },
      { subject: "Fluid Mechanics", present: 41, total: 45 },
      { subject: "Strength of Materials", present: 45, total: 46 },
      { subject: "Maths-II", present: 39, total: 40 },
    ],
    marks: [
      { subject: "Thermodynamics", internal: 23, external: 62, total: 85 },
      { subject: "Fluid Mechanics", internal: 21, external: 56, total: 77 },
      { subject: "Strength of Materials", internal: 24, external: 68, total: 92 },
      { subject: "Maths-II", internal: 22, external: 60, total: 82 },
    ],
    feeStatus: "Partial", cgpa: 8.8,
  },
];

const TEACHERS: TeacherRecord[] = [
  { id: "T001", name: "Prof. Sharma", email: "sharma@klsvdit.edu", password: "teacher123", department: "CSE", subjects: ["Data Structures", "DBMS"] },
  { id: "T002", name: "Prof. Patil", email: "patil@klsvdit.edu", password: "teacher123", department: "ECE", subjects: ["Signals & Systems", "Microprocessors"] },
  { id: "T003", name: "Prof. Hegde", email: "hegde@klsvdit.edu", password: "teacher123", department: "MECH", subjects: ["Thermodynamics", "Fluid Mechanics"] },
];

const SPECIAL_USERS: Record<string, User & { password: string }> = {
  "hod_cse@klsvdit.edu": { name: "Dr. Rajesh Naik", role: "hod", email: "hod_cse@klsvdit.edu", password: "hod123", department: "CSE" },
  "hod_ece@klsvdit.edu": { name: "Dr. Meera Joshi", role: "hod", email: "hod_ece@klsvdit.edu", password: "hod123", department: "ECE" },
  "principal@klsvdit.edu": { name: "Dr. S. B. Patil", role: "principal", email: "principal@klsvdit.edu", password: "principal123" },
  "admin@klsvdit.edu": { name: "Office Admin", role: "management", email: "admin@klsvdit.edu", password: "admin123" },
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (identifier: string, password: string) => {
    // Check if it's a USN (student login: USN + DOB as password)
    const student = STUDENTS.find(s => s.usn.toLowerCase() === identifier.toLowerCase());
    if (student && password === student.dob) {
      setUser({ name: student.name, role: "student", email: student.usn, usn: student.usn, department: student.department });
      return true;
    }

    // Check teacher login
    const teacher = TEACHERS.find(t => t.email.toLowerCase() === identifier.toLowerCase());
    if (teacher && password === teacher.password) {
      setUser({ name: teacher.name, role: "teacher", email: teacher.email, department: teacher.department });
      return true;
    }

    // Check special users (HOD, Principal, Management)
    const special = SPECIAL_USERS[identifier.toLowerCase()];
    if (special && special.password === password) {
      setUser({ name: special.name, role: special.role, email: special.email, department: special.department });
      return true;
    }

    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, allStudents: STUDENTS, allTeachers: TEACHERS }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
