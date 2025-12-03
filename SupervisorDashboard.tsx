import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { LogEntryCard, LogEntry } from "@/components/dashboard/LogEntryCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, ClipboardList, CheckCircle2, Clock, FileText, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

const pendingLogs: LogEntry[] = [
  {
    id: "1",
    date: "Dec 2, 2025",
    title: "API Development",
    description: "Developed RESTful API endpoints for user authentication and product management modules using Express.js.",
    hours: 8,
    status: "pending",
    attachments: 1,
    studentName: "Panashe Chivhanga",
  },
  {
    id: "2",
    date: "Dec 2, 2025",
    title: "UI/UX Design Review",
    description: "Participated in design review meeting and provided feedback on the new dashboard layouts.",
    hours: 3,
    status: "pending",
    studentName: "Tatenda Moyo",
  },
  {
    id: "3",
    date: "Dec 1, 2025",
    title: "Database Migration",
    description: "Worked on migrating legacy database to new PostgreSQL instance with proper data validation.",
    hours: 6,
    status: "pending",
    attachments: 2,
    studentName: "Rudo Mutasa",
  },
];

const SupervisorDashboard = () => {
  const [logs, setLogs] = useState(pendingLogs);

  const handleApprove = (id: string) => {
    setLogs(logs.filter(log => log.id !== id));
    toast({
      title: "Entry Approved",
      description: "The log entry has been approved successfully.",
    });
  };

  const handleReject = (id: string) => {
    setLogs(logs.filter(log => log.id !== id));
    toast({
      title: "Entry Rejected",
      description: "The log entry has been rejected. Feedback will be sent to the student.",
      variant: "destructive",
    });
  };

  return (
    <DashboardLayout role="supervisor" userName="Mr. John Smith">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold mb-2">Supervisor Dashboard</h1>
        <p className="text-muted-foreground">Review and manage student attachment logs</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          title="Assigned Students"
          value={8}
          icon={<Users className="h-6 w-6" />}
          variant="primary"
        />
        <StatsCard
          title="Pending Reviews"
          value={logs.length}
          icon={<Clock className="h-6 w-6" />}
          variant="warning"
        />
        <StatsCard
          title="Approved This Week"
          value={24}
          icon={<CheckCircle2 className="h-6 w-6" />}
          variant="success"
        />
        <StatsCard
          title="Reports Submitted"
          value={3}
          icon={<FileText className="h-6 w-6" />}
          variant="accent"
        />
      </div>

      {/* Pending Reviews */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Pending Reviews</CardTitle>
              <Link to="/supervisor/logs">
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {logs.length > 0 ? (
                logs.map((log) => (
                  <LogEntryCard
                    key={log.id}
                    entry={log}
                    showActions
                    onApprove={handleApprove}
                    onReject={handleReject}
                  />
                ))
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <CheckCircle2 className="h-12 w-12 mx-auto mb-4 text-success" />
                  <p className="font-medium">All caught up!</p>
                  <p className="text-sm">No pending reviews at the moment.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Student Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Student Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {["Panashe Chivhanga", "Tatenda Moyo", "Rudo Mutasa", "Kudzi Ncube"].map((name, i) => (
                  <div key={name} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
                      {name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{name}</p>
                      <p className="text-xs text-muted-foreground">{[12, 8, 15, 10][i]} entries this week</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link to="/supervisor/evaluations">
                <Button variant="outline" className="w-full justify-start">
                  <ClipboardList className="h-4 w-4 mr-2" />
                  Submit Evaluation
                </Button>
              </Link>
              <Link to="/supervisor/reports">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SupervisorDashboard;
