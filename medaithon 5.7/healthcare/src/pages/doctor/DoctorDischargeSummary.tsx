import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

// Dummy discharge summary data
const summary = {
  patientName: "John Doe",
  uhid: "UHID001",
  admissionDate: "2025-10-01",
  dischargeDate: "2025-10-10",
  diagnosis: "Diabetes Mellitus, Hypertension",
  treatment: "Insulin therapy, antihypertensives, dietary management",
  outcome: "Stable, advised follow-up",
  doctor: "Dr. Smith",
};

export default function DoctorDischargeSummary() {
  const handleDownload = () => {
    // For demo, just download a text file. Replace with PDF logic as needed.
    const text = `Discharge Summary\n\nPatient Name: ${summary.patientName}\nUHID: ${summary.uhid}\nAdmission Date: ${summary.admissionDate}\nDischarge Date: ${summary.dischargeDate}\nDiagnosis: ${summary.diagnosis}\nTreatment: ${summary.treatment}\nOutcome: ${summary.outcome}\nDoctor: ${summary.doctor}`;
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `DischargeSummary-${summary.uhid}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Discharge Summary</CardTitle>
          <p className="text-muted-foreground text-sm mt-2">
            Download patient discharge summaries after treatment completion.
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 mb-6">
            <div><span className="font-semibold">Patient Name:</span> {summary.patientName}</div>
            <div><span className="font-semibold">UHID:</span> {summary.uhid}</div>
            <div><span className="font-semibold">Admission Date:</span> {summary.admissionDate}</div>
            <div><span className="font-semibold">Discharge Date:</span> {summary.dischargeDate}</div>
            <div><span className="font-semibold">Diagnosis:</span> {summary.diagnosis}</div>
            <div><span className="font-semibold">Treatment:</span> {summary.treatment}</div>
            <div><span className="font-semibold">Outcome:</span> {summary.outcome}</div>
            <div><span className="font-semibold">Doctor:</span> {summary.doctor}</div>
          </div>
          <Button onClick={handleDownload} className="w-full">Download Discharge Summary</Button>
        </CardContent>
      </Card>
    </div>
  );
}
