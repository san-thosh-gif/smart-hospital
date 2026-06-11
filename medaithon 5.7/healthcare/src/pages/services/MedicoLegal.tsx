import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { logFormSubmission } from "@/lib/api";
import jsPDF from "jspdf";

export default function MedicoLegal() {
  const [form, setForm] = useState({
    triage: "",
    patientName: "",
    age: "",
    gender: "",
    injuryEvidence: "",
    firNumber: "",
    firDetails: "",
    forensicOpinion: "",
    guardianSignature: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await logFormSubmission("medico-legal-case", form);
      setSubmitted(true);
    } catch (error) {
      console.error("Failed to store medico legal form:", error);
      alert("Unable to store this documentation right now. Please try again.");
    }
  }

  function handleDownloadPDF() {
  const doc = new jsPDF();
  doc.text("Medico Legal Case Documentation", 10, 10);
  doc.text(`ER Triage: ${form.triage}`, 10, 20);
  doc.text(`Patient Name: ${form.patientName}`, 10, 30);
  doc.text(`Age: ${form.age}`, 10, 40);
  doc.text(`Gender: ${form.gender}`, 10, 50);
  doc.text(`Injury Evidence: ${form.injuryEvidence}`, 10, 60);
  doc.text(`FIR Number: ${form.firNumber}`, 10, 70);
  doc.text(`FIR Details: ${form.firDetails}`, 10, 80);
  doc.text(`Forensic Opinion: ${form.forensicOpinion}`, 10, 90);
  doc.text(`Guardian E-Signature: ${form.guardianSignature}`, 10, 100);
  doc.save("medico-legal-case.pdf");
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="bg-gradient-hero text-white py-12">
        <div className="container">
          <h1 className="text-4xl font-bold mb-2">Medico Legal Case Documentation System</h1>
          <p className="text-xl">Document ER triage, patient, injury, FIR, forensic, e-signature, and download as PDF</p>
        </div>
      </div>
      <div className="container py-8">
        <Card>
          <CardHeader>
            <CardTitle>Case Documentation Form</CardTitle>
          </CardHeader>
          <CardContent>
            {!submitted ? (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block font-medium mb-1">ER Triage Data</label>
                  <input name="triage" value={form.triage} onChange={handleChange} required className="w-full border rounded px-3 py-2" placeholder="Triage details" />
                </div>
                <div>
                  <label className="block font-medium mb-1">Patient Name</label>
                  <input name="patientName" value={form.patientName} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block font-medium mb-1">Age</label>
                    <input name="age" value={form.age} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
                  </div>
                  <div className="flex-1">
                    <label className="block font-medium mb-1">Gender</label>
                    <input name="gender" value={form.gender} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
                  </div>
                </div>
                <div>
                  <label className="block font-medium mb-1">Injury Evidence</label>
                  <textarea name="injuryEvidence" value={form.injuryEvidence} onChange={handleChange} required className="w-full border rounded px-3 py-2" rows={2} />
                </div>
                <div>
                  <label className="block font-medium mb-1">FIR Number</label>
                  <input name="firNumber" value={form.firNumber} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
                </div>
                <div>
                  <label className="block font-medium mb-1">FIR Details</label>
                  <textarea name="firDetails" value={form.firDetails} onChange={handleChange} required className="w-full border rounded px-3 py-2" rows={2} />
                </div>
                <div>
                  <label className="block font-medium mb-1">Forensic Opinion</label>
                  <textarea name="forensicOpinion" value={form.forensicOpinion} onChange={handleChange} required className="w-full border rounded px-3 py-2" rows={2} />
                </div>
                <div>
                  <label className="block font-medium mb-1">Guardian E-Signature</label>
                  <input name="guardianSignature" value={form.guardianSignature} onChange={handleChange} required className="w-full border rounded px-3 py-2" placeholder="Type guardian name as e-signature" />
                </div>
                <Button type="submit" className="w-full">Submit & Review</Button>
              </form>
            ) : (
              <div className="space-y-4">
                <p className="font-semibold">All details collected. You can now download the documentation as PDF.</p>
                <Button onClick={handleDownloadPDF} className="w-full">Download PDF</Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
