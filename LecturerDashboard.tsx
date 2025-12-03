import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Users, ClipboardList, Building2, FileText, ArrowRight, Download, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const students = [
  { name: "Panashe Chivhanga", company: "TechCorp Zimbabwe", progress: 75, entries: 24, status: "on-track" },
  { name: "Tatenda Moyo", company: "Innovate Solutions", progress: 60, entries: 18, status: "on-track" },
  { name: "Rudo Mutasa", company: "DataSystems Ltd", progress: 45, entries: 12, status: "needs-attention" },
  { name: "Kudzi Ncube", company: "WebDev Agency", progress: 80, entries: 28, status: "excellent" },
  { name: "Tino Makoni", company: "CloudTech Africa", progress: 30, entries: 8, status: "at-risk" },
];

const statusStyles = {
  "excellent": "bg-success/10 text-success border-success/20",
  "on-track": "bg-primary/10 text-primary border-primary/20",
  "needs-attention": "bg-warning/10 text-warning border-warning/20",
  "at-risk": "bg-destructive/10 text-destructive border-destructive/20",
};

const LecturerDashboard = () => {
  return (
    <DashboardLayout role="lecturer" userName="Dr. Sarah Nyathi">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-bold mb-2">Lecturer Dashboard</h1>
          <p className="text-muted-foreground">Monitor and evaluate student attachment progress</p>
        </div>
        <Link to="/lecturer/reports">
          <Button variant="hero" className="mt-4 md:mt-0">
            <Download className="h-5 w-5 mr-2" />
            Export Reports
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          title="Total Students"
          value={12}
          icon={<Users className="h-6 w-6" />}
          variant="primary"
        />
        <StatsCard
          title="Total Log Entries"
          value={186}
          icon={<ClipboardList className="h-6 w-6" />}
          variant="success"
          trend={{ value: 8, isPositive: true }}
        />
        <StatsCard
          title="Companies"
          value={8}
          icon={<Building2 className="h-6 w-6" />}
          variant="accent"
        />
        <StatsCard
          title="Reports Generated"
          value={15}
          icon={<FileText className="h-6 w-6" />}
          variant="warning"
        />
      </div>

      {/* Student Progress Table */}
      <Card className="mb-6">
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Student Progress Overview</CardTitle>
          <Link to="/lecturer/students">
            <Button variant="ghost" size="sm">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Student</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Company</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Progress</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Entries</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <tr key={student.name} className="border-b last:border-0 animate-fade-up" style={{ animationDelay: `${index * 50}ms` }}>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
                          {student.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <span className="font-medium">{student.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">{student.company}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <Progress value={student.progress} className="w-24" />
                        <span className="text-sm font-medium">{student.progress}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-medium">{student.entries}</td>
                    <td className="py-4 px-4">
                      <Badge className={cn("capitalize", statusStyles[student.status as keyof typeof statusStyles])}>
                        {student.status.replace("-", " ")}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Activity Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Average entries per student</span>
                <span className="font-semibold">15.5</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Average approval rate</span>
                <span className="font-semibold text-success">94%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Students on track</span>
                <span className="font-semibold">10/12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Pending evaluations</span>
                <span className="font-semibold text-warning">3</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Upcoming Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-destructive/5 border border-destructive/20">
                <div className="w-2 h-2 bg-destructive rounded-full" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Mid-term evaluations due</p>
                  <p className="text-xs text-muted-foreground">5 students pending</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-warning/5 border border-warning/20">
                <div className="w-2 h-2 bg-warning rounded-full" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Site visit - TechCorp</p>
                  <p className="text-xs text-muted-foreground">Scheduled for Dec 10</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <div className="w-2 h-2 bg-muted-foreground rounded-full" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Monthly report submission</p>
                  <p className="text-xs text-muted-foreground">Due Dec 15</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default LecturerDashboard;
