import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/sonner";
import { logFormSubmission } from "@/lib/api";

// Simulate a shared store for demonstration (in real app, use backend or context)
const ADR_STORE_KEY = "adr_reports";

function saveADR(data) {
  const existing = JSON.parse(localStorage.getItem(ADR_STORE_KEY) || "[]");
  localStorage.setItem(ADR_STORE_KEY, JSON.stringify([...existing, data]));
}

export default function PatientAdverseDrugReaction() {
  const [form, setForm] = useState({ patient: "", doctor: "", reaction: "", consent: false });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await logFormSubmission("patient-adr-consent", form);
      saveADR({ ...form, date: new Date().toISOString() });
      toast.success("ADR consent sent to doctor!");
      setForm({ patient: "", doctor: "", reaction: "", consent: false });
    } catch (error) {
      console.error("Failed to store ADR consent:", error);
      toast.error("Unable to send consent right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Adverse Drug Reaction Consent</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block mb-1 font-medium">Patient Name</label>
              <Input name="patient" value={form.patient} onChange={handleChange} required />
            </div>
            <div>
              <label className="block mb-1 font-medium">Consulting Doctor</label>
              <Input name="doctor" value={form.doctor} onChange={handleChange} required />
            </div>
            <div>
              <label className="block mb-1 font-medium">Describe Reaction</label>
              <Textarea name="reaction" value={form.reaction} onChange={handleChange} required />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" name="consent" checked={form.consent} onChange={handleChange} required />
              <span>I consent to share this with my doctor</span>
            </div>
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? "Sending..." : "Send Consent"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
