import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Clock, Upload, Save, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

const NewLogEntry = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Log Entry Submitted",
        description: "Your log entry has been submitted for review.",
      });
      navigate("/student/logs");
    }, 1000);
  };

  return (
    <DashboardLayout role="student" userName="Panashe Chivhanga">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link to="/student" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
          <h1 className="font-serif text-3xl font-bold mb-2">New Log Entry</h1>
          <p className="text-muted-foreground">Document your daily activities and accomplishments</p>
        </div>

        <form onSubmit={handleSubmit}>
          <Card className="animate-fade-up">
            <CardHeader>
              <CardTitle>Activity Details</CardTitle>
              <CardDescription>Fill in the details of your work activities</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Date and Hours */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="date"
                      type="date"
                      className="pl-10"
                      defaultValue={new Date().toISOString().split("T")[0]}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hours">Hours Worked</Label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="hours"
                      type="number"
                      min="1"
                      max="12"
                      placeholder="8"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">Activity Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Database Schema Design"
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the tasks you completed, skills you learned, and challenges you faced..."
                  rows={6}
                  required
                />
              </div>

              {/* Skills Learned */}
              <div className="space-y-2">
                <Label htmlFor="skills">Skills / Technologies Used</Label>
                <Input
                  id="skills"
                  placeholder="e.g., React, Node.js, SQL, Team Collaboration"
                />
              </div>

              {/* File Upload */}
              <div className="space-y-2">
                <Label>Attachments (Optional)</Label>
                <div className="border-2 border-dashed rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-3" />
                  <p className="text-sm font-medium">Drop files here or click to upload</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Screenshots, documents, or code snippets (Max 10MB)
                  </p>
                  <input type="file" className="hidden" multiple />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex gap-4 mt-6">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => navigate("/student")}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="hero"
              className="flex-1"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                "Submitting..."
              ) : (
                <>
                  <Save className="h-5 w-5 mr-2" />
                  Submit Entry
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default NewLogEntry;
