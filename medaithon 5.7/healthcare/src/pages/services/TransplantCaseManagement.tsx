import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { toast } from "../../components/ui/sonner";
import { logFormSubmission } from "@/lib/api";

const initialForm = {
  donorName: "",
  recipientName: "",
  donorDeclaration: "",
  recipientRegistration: "",
  donorConsent: "",
  recipientConsent: "",
  screeningTest: "",
  bloodInvestigation: "",
  surgicalData: "",
};

export default function TransplantCaseManagement() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await logFormSubmission("transplant-case", form);
      toast.success("Transplant case details submitted successfully!");
      setForm(initialForm);
    } catch (error) {
      console.error("Failed to store transplant case:", error);
      toast.error("Unable to store this case right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Transplant Case Management</CardTitle>
          <p className="text-muted-foreground text-sm mt-2">
            Enter details for organ transplant cases, including donor and recipient information, consents, and medical data.
          </p>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-medium">Donor's Name</label>
                <Input name="donorName" value={form.donorName} onChange={handleChange} required />
              </div>
              <div>
                <label className="block mb-1 font-medium">Recipient's Name</label>
                <Input name="recipientName" value={form.recipientName} onChange={handleChange} required />
              </div>
            </div>
            <div>
              <label className="block mb-1 font-medium">Donor Declaration</label>
              <Textarea name="donorDeclaration" value={form.donorDeclaration} onChange={handleChange} required />
            </div>
            <div>
              <label className="block mb-1 font-medium">Recipient Registration</label>
              <Textarea name="recipientRegistration" value={form.recipientRegistration} onChange={handleChange} required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-medium">Donor Consent</label>
                <Textarea name="donorConsent" value={form.donorConsent} onChange={handleChange} required />
              </div>
              <div>
                <label className="block mb-1 font-medium">Recipient Consent</label>
                <Textarea name="recipientConsent" value={form.recipientConsent} onChange={handleChange} required />
              </div>
            </div>
            <div>
              <label className="block mb-1 font-medium">Screening Test Result</label>
              <Textarea name="screeningTest" value={form.screeningTest} onChange={handleChange} required />
            </div>
            <div>
              <label className="block mb-1 font-medium">Blood Investigation</label>
              <Textarea name="bloodInvestigation" value={form.bloodInvestigation} onChange={handleChange} required />
            </div>
            <div>
              <label className="block mb-1 font-medium">Surgical Data</label>
              <Textarea name="surgicalData" value={form.surgicalData} onChange={handleChange} required />
            </div>
            <Button type="submit" className="w-full mt-2" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Case"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
