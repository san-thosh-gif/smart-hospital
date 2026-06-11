import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { toast } from "../../components/ui/sonner";
import { logFormSubmission } from "@/lib/api";

const packages = [
  "Basic Health Checkup",
  "Comprehensive Health Screening",
  "Diabetes Package",
  "Cardiac Risk Assessment",
  "Executive Health Package",
  "Women’s Wellness Package",
  "Senior Citizen Package",
];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  age: "",
  sex: "",
  dob: "",
  package: "",
  testResults: "",
  clinicalFindings: "",
};

export default function MedicalHealthCheck() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await logFormSubmission("medical-health-check", form);
      toast.success("Report will be sent to your email.");
      setForm(initialForm);
    } catch (error) {
      console.error("Failed to store health check data:", error);
      toast.error("Unable to store your health check submission. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Medical Health Check Management</CardTitle>
          <p className="text-muted-foreground text-sm mt-2">
            Fill in the details and select a package for diagnosis. Test results and clinical findings can be entered below.
          </p>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-medium">Name</label>
                <Input name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div>
                <label className="block mb-1 font-medium">Phone No.</label>
                <Input name="phone" value={form.phone} onChange={handleChange} required />
              </div>
              <div>
                <label className="block mb-1 font-medium">Email</label>
                <Input type="email" name="email" value={form.email} onChange={handleChange} required />
              </div>
              <div>
                <label className="block mb-1 font-medium">Age</label>
                <Input name="age" value={form.age} onChange={handleChange} required />
              </div>
              <div>
                <label className="block mb-1 font-medium">Sex</label>
                <select name="sex" value={form.sex} onChange={handleChange} required className="w-full border rounded px-2 py-2">
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block mb-1 font-medium">Date of Birth</label>
                <Input type="date" name="dob" value={form.dob} onChange={handleChange} required />
              </div>
            </div>
            <div>
              <label className="block mb-1 font-medium">Package Booking</label>
              <select name="package" value={form.package} onChange={handleChange} required className="w-full border rounded px-2 py-2">
                <option value="">Select a package</option>
                {packages.map((pkg) => (
                  <option key={pkg} value={pkg}>{pkg}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block mb-1 font-medium">Test Results</label>
              <Textarea name="testResults" value={form.testResults} onChange={handleChange} required />
            </div>
            <div>
              <label className="block mb-1 font-medium">Clinical Findings</label>
              <Textarea name="clinicalFindings" value={form.clinicalFindings} onChange={handleChange} required />
            </div>
            <Button type="submit" className="w-full mt-2" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
