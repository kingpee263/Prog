import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { LogEntryCard, LogEntry } from "@/components/dashboard/LogEntryCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardList, CheckCircle2, Clock, MessageSquare, Plus, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const recentLogs: LogEntry[] = [
  {
    id: "1",
    date: "Dec 2, 2025",
    title: "Database Schema Design",
    description: "Worked on designing the relational database schema for the inventory management system. Created ERD diagrams and normalized tables.",
    hours: 6,
    status: "approved",
    attachments: 2,
    feedback: "Excellent work on the normalization. Consider adding indexes for frequently queried columns.",
  },
  {
    id: "2",
    date: "Dec 1, 2025",
    title: "API Development",
    description: "Developed RESTful API endpoints for user authentication and product management modules.",
    hours: 8,
    status: "pending",
    attachments: 1,
  },
];

const StudentDashboard = () => {
  return (
    <DashboardLayout role="student" userName="Panashe Chivhanga">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-bold mb-2">Welcome back, Panashe!</h1>
          <p className="text-muted-foreground">Track your industrial attachment progress</p>
        </div>
        <Link to="/student/log">
          <Button variant="hero" className="mt-4 md:mt-0">
            <Plus className="h-5 w-5 mr-2" />
            New Log Entry
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          title="Total Entries"
          value={24}
          icon={<ClipboardList className="h-6 w-6" />}
          variant="primary"
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Approved"
          value={18}
          icon={<CheckCircle2 className="h-6 w-6" />}
          variant="success"
        />
        <StatsCard
          title="Pending Review"
          value={5}
          icon={<Clock className="h-6 w-6" />}
          variant="warning"
        />
        <StatsCard
          title="Feedback Received"
          value={15}
          icon={<MessageSquare className="h-6 w-6" />}
          variant="accent"
        />
      </div>

      {/* Recent Activity & Progress */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Recent Log Entries</CardTitle>
              <Link to="/student/logs">
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentLogs.map((log) => (
                <LogEntryCard key={log.id} entry={log} />
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Progress Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Attachment Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Weeks Completed</span>
                    <span className="font-semibold">8 / 12</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full gradient-primary rounded-full" style={{ width: "66%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Total Hours Logged</span>
                    <span className="font-semibold">320 / 480</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-success rounded-full" style={{ width: "66%" }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Deadlines */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Upcoming Deadlines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-warning/5 border border-warning/20">
                  <div className="w-2 h-2 bg-warning rounded-full" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Weekly Report</p>
                    <p className="text-xs text-muted-foreground">Due in 2 days</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Mid-term Evaluation</p>
                    <p className="text-xs text-muted-foreground">Due in 5 days</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
