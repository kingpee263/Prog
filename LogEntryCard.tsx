import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Paperclip, MessageSquare, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LogEntry {
  id: string;
  date: string;
  title: string;
  description: string;
  hours: number;
  status: "pending" | "approved" | "rejected";
  attachments?: number;
  feedback?: string;
  studentName?: string;
}

interface LogEntryCardProps {
  entry: LogEntry;
  showActions?: boolean;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
}

const statusStyles = {
  pending: "bg-warning/10 text-warning border-warning/20",
  approved: "bg-success/10 text-success border-success/20",
  rejected: "bg-destructive/10 text-destructive border-destructive/20",
};

export function LogEntryCard({ entry, showActions, onApprove, onReject }: LogEntryCardProps) {
  return (
    <Card className="animate-fade-up">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            {entry.studentName && (
              <p className="text-sm text-muted-foreground mb-1">{entry.studentName}</p>
            )}
            <h3 className="font-serif text-lg font-semibold">{entry.title}</h3>
          </div>
          <Badge className={cn("capitalize", statusStyles[entry.status])}>
            {entry.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {entry.description}
        </p>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            {entry.date}
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {entry.hours} hours
          </div>
          {entry.attachments && entry.attachments > 0 && (
            <div className="flex items-center gap-1.5">
              <Paperclip className="h-4 w-4" />
              {entry.attachments} files
            </div>
          )}
        </div>

        {entry.feedback && (
          <div className="bg-muted/50 rounded-lg p-3 mb-4">
            <div className="flex items-center gap-2 text-sm font-medium mb-1">
              <MessageSquare className="h-4 w-4" />
              Supervisor Feedback
            </div>
            <p className="text-sm text-muted-foreground">{entry.feedback}</p>
          </div>
        )}

        {showActions && entry.status === "pending" && (
          <div className="flex gap-2 pt-2">
            <Button
              size="sm"
              variant="success"
              className="flex-1"
              onClick={() => onApprove?.(entry.id)}
            >
              <Check className="h-4 w-4 mr-1" />
              Approve
            </Button>
            <Button
              size="sm"
              variant="destructive"
              className="flex-1"
              onClick={() => onReject?.(entry.id)}
            >
              <X className="h-4 w-4 mr-1" />
              Reject
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
