import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import StudentDashboard from "./pages/student/StudentDashboard";
import NewLogEntry from "./pages/student/NewLogEntry";
import StudentLogs from "./pages/student/StudentLogs";
import SupervisorDashboard from "./pages/supervisor/SupervisorDashboard";
import LecturerDashboard from "./pages/lecturer/LecturerDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          
          {/* Student Routes */}
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/log" element={<NewLogEntry />} />
          <Route path="/student/logs" element={<StudentLogs />} />
          <Route path="/student/feedback" element={<StudentDashboard />} />
          
          {/* Supervisor Routes */}
          <Route path="/supervisor" element={<SupervisorDashboard />} />
          <Route path="/supervisor/logs" element={<SupervisorDashboard />} />
          <Route path="/supervisor/evaluations" element={<SupervisorDashboard />} />
          <Route path="/supervisor/reports" element={<SupervisorDashboard />} />
          
          {/* Lecturer Routes */}
          <Route path="/lecturer" element={<LecturerDashboard />} />
          <Route path="/lecturer/students" element={<LecturerDashboard />} />
          <Route path="/lecturer/reports" element={<LecturerDashboard />} />
          <Route path="/lecturer/analytics" element={<LecturerDashboard />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
