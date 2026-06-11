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
  assessmentScores: "",
  activityPerformance: "",
  equipmentUsage: "",
};

export default function DoctorOccupationalTherapy() {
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
      toast.success("Occupational therapy record submitted successfully!");
      setForm(initialForm);
    }, 1200);
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Occupational Therapy Module</CardTitle>
          <p className="text-muted-foreground text-sm mt-2">
            Enter patient referral, assessment scores, activity performance, and equipment usage.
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
            <div>
              <label className="block mb-1 font-medium">Assessment Scores</label>
              <Textarea name="assessmentScores" value={form.assessmentScores} onChange={handleChange} required />
            </div>
            <div>
              <label className="block mb-1 font-medium">Activity Performance</label>
              <Textarea name="activityPerformance" value={form.activityPerformance} onChange={handleChange} required />
            </div>
            <div>
              <label className="block mb-1 font-medium">Equipment Usage</label>
              <Textarea name="equipmentUsage" value={form.equipmentUsage} onChange={handleChange} required />
            </div>
            <Button type="submit" className="w-full mt-2" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Record"}
            </Button>
          </form>
          <div className="mt-8">
            <h3 className="font-semibold mb-2">Learn more about Occupational Therapy</h3>
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                className="rounded-lg border"
                width="100%"
                height="315"
                src="https://youtu.be/xzz5tac2iPI?si=qDGd4muxUVDMsaNj"
                title="What is Occupational Therapy?"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
