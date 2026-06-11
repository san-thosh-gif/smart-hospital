import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, AlertCircle, User, Clock, Activity } from "lucide-react";

export default function DoctorEmergency() {
  const navigate = useNavigate();
  const doctorId = localStorage.getItem("doctor_id") || "DOC001";

  const emergencyCases = [
    { id: "ER-001", patient: "Emergency Patient 1", age: 65, condition: "Cardiac Arrest", arrivalTime: "10:15 AM", priority: "Critical", status: "In Treatment" },
    { id: "ER-002", patient: "Emergency Patient 2", age: 42, condition: "Severe Trauma", arrivalTime: "10:30 AM", priority: "High", status: "Awaiting Surgery" },
    { id: "ER-003", patient: "Emergency Patient 3", age: 28, condition: "Acute Appendicitis", arrivalTime: "11:00 AM", priority: "Medium", status: "Under Observation" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-destructive text-white py-8">
        <div className="container">
          <Button variant="ghost" className="text-white hover:bg-white/10 mb-4" onClick={() => navigate("/doctor/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <div className="flex items-center gap-3">
            <AlertCircle className="h-8 w-8" />
            <div>
              <h1 className="text-3xl font-bold">Emergency Portal</h1>
              <p className="text-white/90">Doctor ID: {doctorId}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid lg:grid-cols-3 gap-4 mb-8">
          <Card className="bg-destructive/10 border-destructive">
            <CardHeader>
              <CardTitle className="text-destructive">Critical</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">1</p>
            </CardContent>
          </Card>
          <Card className="bg-warning/10 border-warning">
            <CardHeader>
              <CardTitle className="text-warning">High Priority</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">1</p>
            </CardContent>
          </Card>
          <Card className="bg-info/10 border-info">
            <CardHeader>
              <CardTitle className="text-info">Medium Priority</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold">1</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Active Emergency Cases</h2>
          {emergencyCases.map((case_) => (
            <Card key={case_.id} className="border-l-4 border-l-destructive">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl flex items-center gap-2">
                      <User className="h-5 w-5 text-primary" />
                      {case_.patient}
                    </CardTitle>
                    <CardDescription>Case ID: {case_.id} | Age: {case_.age}</CardDescription>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    case_.priority === "Critical" ? "bg-destructive/20 text-destructive" :
                    case_.priority === "High" ? "bg-warning/20 text-warning" :
                    "bg-info/20 text-info"
                  }`}>
                    {case_.priority}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Condition</p>
                    <p className="font-medium">{case_.condition}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Arrival Time</p>
                    <p className="font-medium flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {case_.arrivalTime}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="font-medium">{case_.status}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="destructive">
                    <Activity className="mr-2 h-4 w-4" />
                    View Vitals
                  </Button>
                  <Button variant="outline">
                    Assign Treatment
                  </Button>
                  <Button variant="outline">
                    Update Status
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
