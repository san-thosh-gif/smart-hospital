import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Calendar, Clock, MapPin } from "lucide-react";

export default function DoctorDutyAssignments() {
  const navigate = useNavigate();
  const doctorId = localStorage.getItem("doctor_id") || "DOC001";

  const duties = [
    { day: "Monday", shift: "Morning", time: "08:00 AM - 02:00 PM", location: "Cardiology Wing - Room 201" },
    { day: "Tuesday", shift: "Afternoon", time: "02:00 PM - 08:00 PM", location: "Emergency Department" },
    { day: "Wednesday", shift: "Morning", time: "08:00 AM - 02:00 PM", location: "Cardiology Wing - Room 201" },
    { day: "Thursday", shift: "Night", time: "08:00 PM - 08:00 AM", location: "ICU - Critical Care" },
    { day: "Friday", shift: "Morning", time: "08:00 AM - 02:00 PM", location: "Cardiology Wing - Room 201" },
    { day: "Saturday", shift: "OFF", time: "-", location: "-" },
    { day: "Sunday", shift: "Emergency On-Call", time: "As needed", location: "Emergency Department" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container">
          <Button variant="ghost" className="text-white hover:bg-white/10 mb-4" onClick={() => navigate("/doctor/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold">Duty Assignments</h1>
          <p className="text-white/90">Doctor ID: {doctorId}</p>
        </div>
      </div>

      <div className="container py-8">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Weekly Schedule</CardTitle>
            <CardDescription>Your duty roster for the current week</CardDescription>
          </CardHeader>
        </Card>

        <div className="grid gap-4">
          {duties.map((duty, index) => (
            <Card key={index} className={duty.shift === "OFF" ? "opacity-60" : ""}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">{duty.day}</CardTitle>
                    <CardDescription>{duty.shift}</CardDescription>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    duty.shift === "OFF" ? "bg-muted text-muted-foreground" :
                    duty.shift === "Night" ? "bg-info/20 text-info" :
                    duty.shift === "Emergency On-Call" ? "bg-warning/20 text-warning" :
                    "bg-success/20 text-success"
                  }`}>
                    {duty.shift}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{duty.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{duty.location}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
