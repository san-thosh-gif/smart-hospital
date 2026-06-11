import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { toast } from "../../components/ui/sonner";

const initialForm = {
  patientName: "",
  uhid: "",
  referralReason: "",
  sessionDate: "",
  sessionDetails: "",
  exerciseLog: "",
  feedback: "",
};

export default function DoctorPhysiotherapy() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Physiotherapy record submitted successfully!");
      setForm(initialForm);
    }, 1200);
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Physiotherapy Record & Scheduling</CardTitle>
          <p className="text-muted-foreground text-sm mt-2">
            Enter patient referral, session details, exercise logs, and feedback.
          </p>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-medium">Patient Name</label>
                <Input name="patientName" value={form.patientName} onChange={handleChange} required />
              </div>
              <div>
                <label className="block mb-1 font-medium">UHID</label>
                <Input name="uhid" value={form.uhid} onChange={handleChange} required />
              </div>
            </div>
            <div>
              <label className="block mb-1 font-medium">Referral Reason</label>
              <Textarea name="referralReason" value={form.referralReason} onChange={handleChange} required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-medium">Session Date</label>
                <Input type="date" name="sessionDate" value={form.sessionDate} onChange={handleChange} required />
              </div>
              <div>
                <label className="block mb-1 font-medium">Session Details</label>
                <Textarea name="sessionDetails" value={form.sessionDetails} onChange={handleChange} required />
              </div>
            </div>
            <div>
              <label className="block mb-1 font-medium">Exercise Log</label>
              <Textarea name="exerciseLog" value={form.exerciseLog} onChange={handleChange} required />
            </div>
            <div>
              <label className="block mb-1 font-medium">Patient Feedback</label>
              <Textarea name="feedback" value={form.feedback} onChange={handleChange} required />
            </div>
            <Button type="submit" className="w-full mt-2" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Record"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
