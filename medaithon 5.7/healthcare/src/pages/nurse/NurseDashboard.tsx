import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardList, UserCheck } from "lucide-react";

export default function NurseDashboard() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container"><h1 className="text-3xl font-bold">Nurse Portal</h1></div>
      </div>
      <div className="container py-8 grid md:grid-cols-2 gap-6">
        <Card onClick={() => navigate("/nurse/tasks")} className="cursor-pointer">
          <CardHeader>
            <ClipboardList className="h-12 w-12 text-primary mb-4" />
            <CardTitle>Task Assignments</CardTitle>
            <CardDescription>View and manage tasks</CardDescription>
          </CardHeader>
          <CardContent><Button variant="outline" className="w-full">Access</Button></CardContent>
        </Card>
        <Card onClick={() => navigate("/nurse/handovers")} className="cursor-pointer">
          <CardHeader>
            <UserCheck className="h-12 w-12 text-primary mb-4" />
            <CardTitle>Shift Handovers</CardTitle>
            <CardDescription>Digital care logs</CardDescription>
          </CardHeader>
          <CardContent><Button variant="outline" className="w-full">Access</Button></CardContent>
        </Card>
      </div>
    </div>
  );
}
