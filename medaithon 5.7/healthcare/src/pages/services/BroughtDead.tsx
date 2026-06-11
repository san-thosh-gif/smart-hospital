import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { logFormSubmission } from "@/lib/api";
import jsPDF from "jspdf";

export default function BroughtDead() {
  const [form, setForm] = useState({
    arrivalDetails: "",
    assessment: "",
    causeOfDeath: "",
    causeCode: "",
    evidence: "",
    doctorSignature: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await logFormSubmission("brought-dead-record", form);
      setSubmitted(true);
    } catch (error) {
      console.error("Failed to store brought dead record:", error);
      alert("Unable to store this record right now. Please try again.");
    }
  }

  function handleDownloadPDF() {
    const doc = new jsPDF();
    doc.text("Brought Dead Record Report", 10, 10);
    doc.text(`Arrival Details: ${form.arrivalDetails}`, 10, 20);
    doc.text(`Assessment: ${form.assessment}`, 10, 30);
    doc.text(`Cause of Death: ${form.causeOfDeath}`, 10, 40);
    doc.text(`Cause Code: ${form.causeCode}`, 10, 50);
    doc.text(`Evidence: ${form.evidence}`, 10, 60);
    doc.text(`Doctor Signature: ${form.doctorSignature}`, 10, 70);
    doc.save("brought-dead-report.pdf");
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="bg-gradient-hero text-white py-12">
        <div className="container">
          <h1 className="text-4xl font-bold mb-2">Brought Dead Record System</h1>
          <p className="text-xl">Document arrival, assessment, cause of death, code, evidence, and doctor signature. Download death report.</p>
        </div>
      </div>
      <div className="container py-8">
        <Card>
          <CardHeader>
            <CardTitle>Brought Dead Record Form</CardTitle>
          </CardHeader>
          <CardContent>
            {!submitted ? (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block font-medium mb-1">Arrival Details</label>
                  <input name="arrivalDetails" value={form.arrivalDetails} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
                </div>
                <div>
                  <label className="block font-medium mb-1">Assessment</label>
                  <textarea name="assessment" value={form.assessment} onChange={handleChange} required className="w-full border rounded px-3 py-2" rows={2} />
                </div>
                <div>
                  <label className="block font-medium mb-1">Cause of Death</label>
                  <input name="causeOfDeath" value={form.causeOfDeath} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
                </div>
                <div>
                  <label className="block font-medium mb-1">Cause Code</label>
                  <input name="causeCode" value={form.causeCode} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
                </div>
                <div>
                  <label className="block font-medium mb-1">Evidence</label>
                  <textarea name="evidence" value={form.evidence} onChange={handleChange} required className="w-full border rounded px-3 py-2" rows={2} />
                </div>
                <div>
                  <label className="block font-medium mb-1">Doctor Signature</label>
                  <input name="doctorSignature" value={form.doctorSignature} onChange={handleChange} required className="w-full border rounded px-3 py-2" placeholder="Type doctor name as e-signature" />
                </div>
                <Button type="submit" className="w-full">Submit & Review</Button>
              </form>
            ) : (
              <div className="space-y-4">
                <p className="font-semibold">All details collected. You can now download the death report as PDF.</p>
                <Button onClick={handleDownloadPDF} className="w-full">Download Death Report (PDF)</Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
