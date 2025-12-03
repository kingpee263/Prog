import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  ClipboardList,
  Home,
  LogOut,
  MessageSquare,
  Settings,
  Users,
  FileText,
  CheckSquare,
  BarChart3,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: ReactNode;
}

interface DashboardLayoutProps {
  children: ReactNode;
  role: "student" | "supervisor" | "lecturer";
  userName: string;
}

const studentNav: NavItem[] = [
  { label: "Dashboard", href: "/student", icon: <Home className="h-5 w-5" /> },
  { label: "Log Entry", href: "/student/log", icon: <ClipboardList className="h-5 w-5" /> },
  { label: "My Logs", href: "/student/logs", icon: <BookOpen className="h-5 w-5" /> },
  { label: "Feedback", href: "/student/feedback", icon: <MessageSquare className="h-5 w-5" /> },
];

const supervisorNav: NavItem[] = [
  { label: "Dashboard", href: "/supervisor", icon: <Home className="h-5 w-5" /> },
  { label: "Student Logs", href: "/supervisor/logs", icon: <ClipboardList className="h-5 w-5" /> },
  { label: "Evaluations", href: "/supervisor/evaluations", icon: <CheckSquare className="h-5 w-5" /> },
  { label: "Reports", href: "/supervisor/reports", icon: <FileText className="h-5 w-5" /> },
];

const lecturerNav: NavItem[] = [
  { label: "Dashboard", href: "/lecturer", icon: <Home className="h-5 w-5" /> },
  { label: "Students", href: "/lecturer/students", icon: <Users className="h-5 w-5" /> },
  { label: "Reports", href: "/lecturer/reports", icon: <FileText className="h-5 w-5" /> },
  { label: "Analytics", href: "/lecturer/analytics", icon: <BarChart3 className="h-5 w-5" /> },
];

const navMap = {
  student: studentNav,
  supervisor: supervisorNav,
  lecturer: lecturerNav,
};

const roleColors = {
  student: "from-primary to-accent",
  supervisor: "from-accent to-success",
  lecturer: "from-primary to-warning",
};

export function DashboardLayout({ children, role, userName }: DashboardLayoutProps) {
  const location = useLocation();
  const navItems = navMap[role];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col fixed h-full">
        <div className="p-6 border-b border-sidebar-border">
          <Link to="/" className="flex items-center gap-3">
            <div className={cn("w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center", roleColors[role])}>
              <BookOpen className="h-5 w-5 text-sidebar-foreground" />
            </div>
            <div>
              <h1 className="font-serif text-lg font-bold">SALS</h1>
              <p className="text-xs text-sidebar-foreground/60 capitalize">{role} Portal</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                location.pathname === item.href
                  ? "bg-sidebar-accent text-sidebar-primary"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
              {userName.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{userName}</p>
              <p className="text-xs text-sidebar-foreground/60 capitalize">{role}</p>
            </div>
          </div>
          <Link to="/">
            <Button variant="ghost" className="w-full justify-start gap-3 text-sidebar-foreground/70 hover:text-sidebar-foreground mt-2">
              <LogOut className="h-5 w-5" />
              Sign Out
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
