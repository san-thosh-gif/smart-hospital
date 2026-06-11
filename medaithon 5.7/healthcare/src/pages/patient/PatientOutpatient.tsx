import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { toast } from "../../components/ui/sonner";
import { logFormSubmission } from "@/lib/api";

// Dummy data for demonstration
const patientRecords = [
  {
    uhid: "UHID001",
    name: "John Doe",
    healthRecords: "Diabetes, Hypertension",
    ePrescription: "Metformin, Amlodipine",
    bill: "$200",
    risk: "high",
  },
  {
    uhid: "UHID002",
    name: "Jane Smith",
    healthRecords: "Asthma",
    ePrescription: "Salbutamol",
    bill: "$120",
    risk: "low",
  },
];

export default function PatientOutpatient() {
  const [uhid, setUhid] = useState("");
  const [patient, setPatient] = useState<any>(null);
  const [admitted, setAdmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = patientRecords.find((p) => p.uhid === uhid);

    try {
      await logFormSubmission("patient-outpatient-lookup", {
        uhid,
        found: Boolean(found),
        risk: found?.risk || null,
      });
    } catch (error) {
      console.error("Failed to store outpatient lookup:", error);
      toast.error("Unable to record this lookup right now. Please try again.");
    }

    if (!found) {
      toast.error("No records found for this UHID.");
      setPatient(null);
      setAdmitted(false);
      return;
    }
    setPatient(found);
    if (found.risk === "high") {
      setAdmitted(true);
      toast.success("Doctor recommends admission. You are now admitted to the inpatient ward.");
    } else {
      setAdmitted(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Outpatient Portal</CardTitle>
          <p className="text-muted-foreground text-sm mt-2">
            Enter your UHID to view your health records, e-prescription, and bill. If your risk is high, you will be admitted automatically.
          </p>
        </CardHeader>
        <CardContent>
          <form className="flex gap-2 mb-6" onSubmit={handleSubmit}>
            <Input
              placeholder="Enter your UHID"
              value={uhid}
              onChange={e => setUhid(e.target.value)}
              required
            />
            <Button type="submit">Fetch</Button>
          </form>
          {patient && (
            <div className="space-y-4">
              <div><span className="font-semibold">Name:</span> {patient.name}</div>
              <div><span className="font-semibold">Health Records:</span> {patient.healthRecords}</div>
              <div><span className="font-semibold">E-Prescription:</span> {patient.ePrescription}</div>
              <div><span className="font-semibold">Bill:</span> {patient.bill}</div>
              {admitted && (
                <div className="text-green-700 font-bold mt-4">You have been admitted to the inpatient ward based on your risk factors.</div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
