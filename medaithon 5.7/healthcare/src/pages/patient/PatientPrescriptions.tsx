import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Download, FileText, User, Calendar } from "lucide-react";

export default function PatientPrescriptions() {
  const navigate = useNavigate();
  const uhid = localStorage.getItem("patient_uhid") || "UHID001";

  const prescriptions = [
    {
      id: "RX-001",
      date: "2025-01-10",
      doctor: "Dr. Sarah Johnson",
      specialty: "Cardiology",
      medications: [
        { name: "Aspirin 75mg", dosage: "1-0-0", duration: "30 days" },
        { name: "Atorvastatin 10mg", dosage: "0-0-1", duration: "30 days" },
      ],
    },
    {
      id: "RX-002",
      date: "2025-01-05",
      doctor: "Dr. Michael Chen",
      specialty: "General Medicine",
      medications: [
        { name: "Paracetamol 500mg", dosage: "1-1-1", duration: "5 days" },
        { name: "Vitamin D3", dosage: "0-0-1", duration: "60 days" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container">
          <Button variant="ghost" className="text-white hover:bg-white/10 mb-4" onClick={() => navigate("/patient/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold">E-Prescriptions</h1>
          <p className="text-white/90">UHID: {uhid}</p>
        </div>
      </div>

      <div className="container py-8">
        <div className="space-y-6">
          {prescriptions.map((prescription) => (
            <Card key={prescription.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      Prescription {prescription.id}
                    </CardTitle>
                    <CardDescription className="mt-2 space-y-1">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <span>{prescription.doctor} - {prescription.specialty}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{prescription.date}</span>
                      </div>
                    </CardDescription>
                  </div>
                  <Button variant="hero">
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="font-semibold mb-4">Medications:</h3>
                <div className="space-y-4">
                  {prescription.medications.map((med, index) => (
                    <div key={index} className="border rounded-lg p-4 bg-muted/30">
                      <div className="font-semibold text-lg mb-2">{med.name}</div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Dosage:</span>
                          <span className="ml-2 font-medium">{med.dosage}</span>
                          <span className="text-xs text-muted-foreground ml-1">(Morning-Afternoon-Night)</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Duration:</span>
                          <span className="ml-2 font-medium">{med.duration}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
