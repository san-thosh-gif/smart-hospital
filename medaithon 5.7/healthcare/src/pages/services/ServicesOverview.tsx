import { Navbar } from "@/components/Navbar";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Ambulance, Hospital, Activity, Shield, Stethoscope, Trash2, BookOpen, HeartHandshake } from "lucide-react";
import { Link } from "react-router-dom";

export default function ServicesOverview() {
  const services = [
    { icon: Ambulance, title: "Emergency Services", link: "/emergency" },
    { icon: Ambulance, title: "Ambulance Dispatch Management", link: "/ambulance-dispatch" },
    { icon: Hospital, title: "ICU Management", link: "/icu" },
    { icon: Activity, title: "Operation Theatre", link: "/ot-booking" },
    { icon: Shield, title: "Insurance Claims", link: "/insurance" },
    { icon: Stethoscope, title: "Medical Health Check Management", link: "/services/medical-health-check" },
    { icon: Trash2, title: "Housekeeping Bio Medical Waste Management", link: "/services/biomedical-waste" },
    { icon: BookOpen, title: "Mortuary Record Management", link: "/services/mortuary-login" },
    { icon: HeartHandshake, title: "Transplant Case Management", link: "/services/transplant-case" },
  { icon: Hospital, title: "CSSD & Laundry", link: "/services/cssd-laundry" },
  { icon: Hospital, title: "Management Dashboard", link: "/services/management-dashboard" },
  { icon: Hospital, title: "Supply Chain Management", link: "/services/supply-chain-management" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="bg-gradient-hero text-white py-20">
        <div className="container"><h1 className="text-4xl font-bold">Our Services</h1></div>
      </div>
      <div className="container py-8 grid md:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <Link to={service.link} key={i}>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <service.icon className="h-12 w-12 text-primary mb-4" />
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
