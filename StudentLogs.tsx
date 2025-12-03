import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { LogEntryCard, LogEntry } from "@/components/dashboard/LogEntryCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Filter } from "lucide-react";
import { Link } from "react-router-dom";

const allLogs: LogEntry[] = [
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
  {
    id: "3",
    date: "Nov 30, 2025",
    title: "Frontend Implementation",
    description: "Built responsive UI components using React and Tailwind CSS for the dashboard module.",
    hours: 7,
    status: "approved",
    attachments: 3,
    feedback: "Great attention to responsive design. The components are well-structured.",
  },
  {
    id: "4",
    date: "Nov 29, 2025",
    title: "Code Review Session",
    description: "Participated in code review session with senior developers. Learned about best practices and coding standards.",
    hours: 4,
    status: "rejected",
    feedback: "Please provide more specific details about the learning outcomes and practices discussed.",
  },
  {
    id: "5",
    date: "Nov 28, 2025",
    title: "Testing & Documentation",
    description: "Wrote unit tests for the authentication module and updated API documentation.",
    hours: 6,
    status: "approved",
    attachments: 1,
  },
];

const StudentLogs = () => {
  return (
    <DashboardLayout role="student" userName="Panashe Chivhanga">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-bold mb-2">My Log Entries</h1>
          <p className="text-muted-foreground">View and manage all your attachment logs</p>
        </div>
        <Link to="/student/log">
          <Button variant="hero" className="mt-4 md:mt-0">
            <Plus className="h-5 w-5 mr-2" />
            New Entry
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search entries..." className="pl-10" />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-full sm:w-[180px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Log Entries */}
      <div className="grid gap-4">
        {allLogs.map((log, index) => (
          <div key={log.id} style={{ animationDelay: `${index * 100}ms` }}>
            <LogEntryCard entry={log} />
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default StudentLogs;
