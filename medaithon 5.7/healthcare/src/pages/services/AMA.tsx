import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { logFormSubmission } from "@/lib/api";

export default function AMA() {
  const [form, setForm] = useState({
    patientName: "",
    age: "",
    gender: "",
    amaReasons: "",
    signature: "",
    witness: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await logFormSubmission("against-medical-advice", form);
      setSubmitted(true);
    } catch (error) {
      console.error("Failed to store AMA form:", error);
      alert("Unable to store AMA documentation right now. Please try again.");
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="bg-gradient-hero text-white py-12">
        <div className="container">
          <h1 className="text-4xl font-bold mb-2">Against Medical Advice (AMA) Documentation</h1>
          <p className="text-xl">Document patient details, AMA reasons, signature, and witness approval</p>
        </div>
      </div>
      <div className="container py-8">
        <Card>
          <CardHeader>
            <CardTitle>AMA Form</CardTitle>
          </CardHeader>
          <CardContent>
            {!submitted ? (
              <form className="space-y-4" onSubmit={handleSubmit}>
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
                  <label className="block font-medium mb-1">AMA Reasons</label>
                  <textarea name="amaReasons" value={form.amaReasons} onChange={handleChange} required className="w-full border rounded px-3 py-2" rows={2} />
                </div>
                <div>
                  <label className="block font-medium mb-1">Patient Signature</label>
                  <input name="signature" value={form.signature} onChange={handleChange} required className="w-full border rounded px-3 py-2" placeholder="Type patient name as e-signature" />
                </div>
                <div>
                  <label className="block font-medium mb-1">Witness Approval</label>
                  <input name="witness" value={form.witness} onChange={handleChange} required className="w-full border rounded px-3 py-2" placeholder="Witness name" />
                </div>
                <Button type="submit" className="w-full">Submit</Button>
              </form>
            ) : (
              <div className="space-y-4">
                <p className="font-semibold">AMA documentation submitted successfully.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
