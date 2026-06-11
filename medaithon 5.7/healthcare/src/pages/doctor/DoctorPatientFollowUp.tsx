import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function DoctorPatientFollowUp() {
  const [uhid, setUhid] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [severity, setSeverity] = useState("");
  const [nextFollowUp, setNextFollowUp] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/api/patient-follow-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uhid, diagnosis, severity, nextFollowUp })
      });
      if (res.ok) {
        toast.success("Follow-up details submitted to patient portal!");
        setUhid("");
        setDiagnosis("");
        setSeverity("");
        setNextFollowUp("");
      } else {
        toast.error("Failed to submit follow-up. Try again.");
      }
    } catch {
      toast.error("Failed to submit follow-up. Try again.");
    }
  };

  return (
    <div className="container py-12 max-w-xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Patient Follow-Up</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Enter follow-up details for a patient. The information will be sent directly to the patient's portal (UHID-based).
          </CardDescription>
          <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium mb-1">Patient UHID</label>
              <Input required placeholder="Enter UHID" value={uhid} onChange={e => setUhid(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Current Diagnosis State</label>
              <Input required placeholder="Diagnosis details" value={diagnosis} onChange={e => setDiagnosis(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Level of Severity</label>
              <Input required placeholder="e.g. Mild, Moderate, Severe" value={severity} onChange={e => setSeverity(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Next Follow-Up Date</label>
              <Input required type="date" value={nextFollowUp} onChange={e => setNextFollowUp(e.target.value)} />
            </div>
            <Button type="submit" variant="hero" className="mt-2">Submit Follow-Up</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
