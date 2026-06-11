import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, FileText, DollarSign, Activity, Utensils, MessageSquare, LogOut, UserCheck, ClipboardCheck } from "lucide-react";
import { toast } from "sonner";

export default function PatientDashboard() {
  const navigate = useNavigate();
  const uhid = localStorage.getItem("patient_uhid") || "UHID001";

  const handleLogout = () => {
    localStorage.removeItem("patient_uhid");
    toast.success("Logged out successfully");
    navigate("/patient/login");
  };

  const modules = [
    { icon: Calendar, title: "Appointments", desc: "Book and manage appointments", link: "/patient/appointments" },
    { icon: DollarSign, title: "Billing & Payments", desc: "View and pay bills", link: "/patient/billing" },
    { icon: FileText, title: "E-Prescriptions", desc: "Download prescriptions", link: "/patient/prescriptions" },
    { icon: Activity, title: "Lab Records", desc: "View test results", link: "/patient/lab-records" },
    { icon: Utensils, title: "Diet & Nutrition", desc: "Personalized diet plans", link: "/patient/diet-nutrition" },
    { icon: MessageSquare, title: "Feedback", desc: "Share your experience", link: "/patient/feedback" },
    { icon: UserCheck, title: "Outpatient", desc: "Access your health records, e-prescription, and bill. Admission if required.", link: "/patient/outpatient" },
    { icon: ClipboardCheck, title: "Discharge Summary", desc: "Download your discharge summary after treatment.", link: "/patient/discharge-summary" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Patient Dashboard</h1>
            <p className="text-white/90">UHID: {uhid}</p>
          </div>
          <Button variant="outline" className="border-white text-white hover:bg-white/10" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
