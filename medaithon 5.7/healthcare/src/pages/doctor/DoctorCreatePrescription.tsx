import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Plus, Trash2, FileText } from "lucide-react";
import { toast } from "sonner";

export default function DoctorCreatePrescription() {
  const navigate = useNavigate();
  const doctorId = localStorage.getItem("doctor_id") || "DOC001";
  const [medications, setMedications] = useState([{ name: "", dosage: "", duration: "" }]);

  const addMedication = () => {
    setMedications([...medications, { name: "", dosage: "", duration: "" }]);
  };

  const removeMedication = (index: number) => {
    setMedications(medications.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("E-Prescription created successfully!");
    navigate("/doctor/patients");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container">
          <Button variant="ghost" className="text-white hover:bg-white/10 mb-4" onClick={() => navigate("/doctor/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold">Create E-Prescription</h1>
          <p className="text-white/90">Doctor ID: {doctorId}</p>
        </div>
      </div>

      <div className="container py-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <FileText className="h-6 w-6 text-primary" />
              New Prescription
            </CardTitle>
            <CardDescription>Enter patient details and medication information</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Patient UHID</Label>
                  <Input placeholder="Enter UHID" required />
                </div>
                <div className="space-y-2">
                  <Label>Patient Name</Label>
                  <Input placeholder="Auto-filled from UHID" disabled />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Diagnosis</Label>
                <Textarea placeholder="Enter diagnosis details" rows={3} />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-lg">Medications</Label>
                  <Button type="button" variant="outline" onClick={addMedication}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Medication
                  </Button>
                </div>

                {medications.map((med, index) => (
                  <Card key={index} className="bg-muted/30">
                    <CardContent className="pt-6">
                      <div className="grid md:grid-cols-4 gap-4">
                        <div className="md:col-span-2 space-y-2">
                          <Label>Medicine Name</Label>
                          <Input placeholder="e.g., Paracetamol 500mg" required />
                        </div>
                        <div className="space-y-2">
                          <Label>Dosage</Label>
                          <Input placeholder="e.g., 1-0-1" required />
                        </div>
                        <div className="space-y-2">
                          <Label>Duration</Label>
                          <Input placeholder="e.g., 7 days" required />
                        </div>
                      </div>
                      {medications.length > 1 && (
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          className="mt-4"
                          onClick={() => removeMedication(index)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Remove
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="space-y-2">
                <Label>Instructions</Label>
                <Textarea placeholder="Special instructions for the patient" rows={3} />
              </div>

              <div className="space-y-2">
                <Label>Follow-up Date</Label>
                <Input type="date" />
              </div>

              <div className="space-y-2">
                <Label>Doctor E-Signature</Label>
                <Input placeholder="Type your name as e-signature" required />
              </div>
              <div className="flex gap-4 pt-2">
                <Button type="submit" variant="hero" className="flex-1">
                  Create & Save Prescription
                </Button>
                <Button type="button" variant="outline" onClick={() => navigate("/doctor/patients")}> 
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
