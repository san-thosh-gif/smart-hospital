import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/sonner";

const initialDrugs = [
  { id: 1, name: "Morphine", request: 10, dispensed: 8, quantity: 2 },
  { id: 2, name: "Fentanyl", request: 5, dispensed: 5, quantity: 0 },
  { id: 3, name: "Oxycodone", request: 7, dispensed: 4, quantity: 3 },
];

export default function NarcoticsControl() {
  const [drugs, setDrugs] = useState(initialDrugs);
  const [form, setForm] = useState({ name: "", request: "", dispensed: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const req = parseInt(form.request, 10) || 0;
    const disp = parseInt(form.dispensed, 10) || 0;
    setDrugs([
      ...drugs,
      { id: drugs.length + 1, name: form.name, request: req, dispensed: disp, quantity: req - disp },
    ]);
    toast.success("Narcotic drug record added!");
    setForm({ name: "", request: "", dispensed: "" });
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Narcotics Medication Control & Record Management</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4" onSubmit={handleSubmit}>
            <Input name="name" placeholder="Drug Name" value={form.name} onChange={handleChange} required />
            <Input name="request" placeholder="Drug Request" type="number" value={form.request} onChange={handleChange} required />
            <Input name="dispensed" placeholder="Drug Dispensed" type="number" value={form.dispensed} onChange={handleChange} required />
            <Button type="submit" className="md:col-span-3">Add Record</Button>
          </form>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border">
              <thead>
                <tr className="bg-muted">
                  <th className="px-3 py-2 border">Drug Name</th>
                  <th className="px-3 py-2 border">Drug Request</th>
                  <th className="px-3 py-2 border">Drug Dispensed</th>
                  <th className="px-3 py-2 border">Quantity Remaining</th>
                </tr>
              </thead>
              <tbody>
                {drugs.map((drug) => (
                  <tr key={drug.id}>
                    <td className="px-3 py-2 border">{drug.name}</td>
                    <td className="px-3 py-2 border">{drug.request}</td>
                    <td className="px-3 py-2 border">{drug.dispensed}</td>
                    <td className="px-3 py-2 border">{drug.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
