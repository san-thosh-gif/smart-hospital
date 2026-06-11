import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Search, User, FileText, Activity } from "lucide-react";

export default function DoctorPatients() {
  const navigate = useNavigate();
  const doctorId = localStorage.getItem("doctor_id") || "DOC001";

  const patients = [
    { uhid: "UHID001", name: "John Doe", age: 45, condition: "Hypertension", lastVisit: "2025-01-10", status: "Stable" },
    { uhid: "UHID002", name: "Jane Smith", age: 38, condition: "Diabetes Type 2", lastVisit: "2025-01-12", status: "Under Treatment" },
    { uhid: "UHID003", name: "Robert Johnson", age: 52, condition: "Cardiac Arrhythmia", lastVisit: "2025-01-14", status: "Critical" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container">
          <Button variant="ghost" className="text-white hover:bg-white/10 mb-4" onClick={() => navigate("/doctor/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold">Patient Management</h1>
          <p className="text-white/90">Doctor ID: {doctorId}</p>
        </div>
      </div>

      <div className="container py-8">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Search Patient</CardTitle>
            <CardDescription>Search by UHID or name</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Input placeholder="Enter UHID or patient name" className="flex-1" />
              <Button variant="hero">
                <Search className="mr-2 h-4 w-4" />
                Search
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Your Patients</h2>
          {patients.map((patient) => (
            <Card key={patient.uhid} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl flex items-center gap-2">
                      <User className="h-5 w-5 text-primary" />
                      {patient.name}
                    </CardTitle>
                    <CardDescription>UHID: {patient.uhid} | Age: {patient.age}</CardDescription>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    patient.status === "Critical" ? "bg-destructive/20 text-destructive" :
                    patient.status === "Stable" ? "bg-success/20 text-success" :
                    "bg-warning/20 text-warning"
                  }`}>
                    {patient.status}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Condition</p>
                    <p className="font-medium">{patient.condition}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Last Visit</p>
                    <p className="font-medium">{patient.lastVisit}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <FileText className="mr-2 h-4 w-4" />
                    View Records
                  </Button>
                  <Button variant="outline">
                    <Activity className="mr-2 h-4 w-4" />
                    View Vitals
                  </Button>
                  <Button variant="hero" onClick={() => navigate("/doctor/prescriptions")}>
                    Create Prescription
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
