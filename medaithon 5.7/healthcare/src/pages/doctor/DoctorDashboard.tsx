import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, FileText, Calendar, Ambulance, LogOut, Activity, Hand, ClipboardCheck, Package, ShoppingCart, Pill } from "lucide-react";
import { toast } from "sonner";

export default function DoctorDashboard() {
  const navigate = useNavigate();
  const doctorId = localStorage.getItem("doctor_id") || "DOC001";

  const handleLogout = () => {
    localStorage.removeItem("doctor_id");
    toast.success("Logged out successfully");
    navigate("/doctor/login");
  };

  const modules = [
    { icon: Users, title: "Patient Management", desc: "View and manage patient records", link: "/doctor/patients" },
    { icon: FileText, title: "E-Prescriptions", desc: "Create digital prescriptions", link: "/doctor/prescriptions" },
    { icon: Calendar, title: "Duty Assignments", desc: "View your schedule", link: "/doctor/duty-assignments" },
    { icon: Ambulance, title: "Emergency Portal", desc: "Access emergency services", link: "/doctor/emergency" },
    { icon: Activity, title: "Physiotherapy Record & Scheduling", desc: "Manage referrals, session logs, and feedback", link: "/doctor/physiotherapy" },
    { icon: Hand, title: "Occupational Therapy Module", desc: "Manage referrals, assessment, and activities", link: "/doctor/occupational-therapy" },
    { icon: ClipboardCheck, title: "Discharge Summary", desc: "Download patient discharge summaries.", link: "/doctor/discharge-summary" },
    { icon: Package, title: "Medicine Inventory", desc: "Check stock availability", link: "/pharmacy/inventory" },
    { icon: ShoppingCart, title: "Dispense Medicine", desc: "Process UHID-based orders", link: "/pharmacy/dispense" },
    { icon: Pill, title: "Narcotics Medication Control & Record Management", desc: "Track, request, and dispense narcotic drugs", link: "/pharmacy/narcotics" },
    { icon: FileText, title: "Adverse Drug Reaction Inbox", desc: "View ADR consents from patients", link: "/doctor/adverse-drug-reaction-inbox" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Doctor Dashboard</h1>
            <p className="text-white/90">Doctor ID: {doctorId}</p>
          </div>
          <Button variant="outline" className="border-white text-white hover:bg-white/10" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid md:grid-cols-2 gap-6">
          {modules.map((module, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate(module.link)}>
              <CardHeader>
                <module.icon className="h-12 w-12 text-primary mb-4" />
                <CardTitle>{module.title}</CardTitle>
                <CardDescription>{module.desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">Access</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
