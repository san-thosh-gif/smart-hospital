import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { toast } from "../../components/ui/sonner";
import { logFormSubmission } from "@/lib/api";

const initialEquipments = [
  { name: "Ventilator", available: 5, expires: "2027-03-15", service: "2025-12-01", repair: "No" },
  { name: "Defibrillator", available: 3, expires: "2026-08-10", service: "2025-11-10", repair: "Yes" },
  { name: "Infusion Pump", available: 10, expires: "2028-01-20", service: "2025-10-20", repair: "No" },
  { name: "Gas Cylinder (OT)", available: 8, expires: "2026-05-30", service: "2025-09-15", repair: "No" },
  { name: "ECG Machine", available: 2, expires: "2027-11-05", service: "2025-12-20", repair: "No" },
];

export default function BiomedicalDashboard() {
  const [equipments, setEquipments] = useState(initialEquipments);
  const [biomedUser, setBiomedUser] = useState("");
  const [newEquipment, setNewEquipment] = useState({ name: "", available: "", expires: "", service: "", repair: "No" });

  useEffect(() => {
    const user = localStorage.getItem("biomed_user");
    if (!user) {
      toast.error("Please login as hospital management.");
      window.location.href = "/biomedical-login";
    } else {
      setBiomedUser(user);
    }
  }, []);

  const handleAddEquipment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEquipment.name || !newEquipment.available || !newEquipment.expires || !newEquipment.service) {
      toast.error("Please fill all fields.");
      return;
    }

    try {
      await logFormSubmission("biomedical-add-equipment", newEquipment);
      setEquipments([
        ...equipments,
        { ...newEquipment, available: Number(newEquipment.available) },
      ]);
      setNewEquipment({ name: "", available: "", expires: "", service: "", repair: "No" });
      toast.success("Equipment added successfully.");
    } catch (error) {
      console.error("Failed to store equipment entry:", error);
      toast.error("Unable to save equipment right now. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Biomedical Equipment Dashboard</CardTitle>
            <div className="text-muted-foreground mt-2">Welcome, <span className="font-bold">{biomedUser}</span></div>
          </CardHeader>
          <CardContent>
            <h3 className="font-semibold text-lg mb-2">Equipments Available</h3>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full text-sm border rounded-lg">
                <thead>
                  <tr className="bg-muted">
                    <th className="p-2">Name</th>
                    <th className="p-2">Available</th>
                    <th className="p-2">Expiry Date</th>
                    <th className="p-2">Service Date</th>
                    <th className="p-2">Repair Needed</th>
                  </tr>
                </thead>
                <tbody>
                  {equipments.map((eq, i) => (
                    <tr key={i} className="even:bg-muted/20">
                      <td className="p-2 font-medium">{eq.name}</td>
                      <td className="p-2">{eq.available}</td>
                      <td className="p-2">{eq.expires}</td>
                      <td className="p-2">{eq.service}</td>
                      <td className="p-2">{eq.repair}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="font-semibold text-lg mb-2 mt-8">Add New Equipment</h3>
            <form className="grid md:grid-cols-5 gap-4 mb-4" onSubmit={handleAddEquipment}>
              <input
                className="border rounded px-2 py-1"
                placeholder="Name"
                value={newEquipment.name}
                onChange={e => setNewEquipment({ ...newEquipment, name: e.target.value })}
                required
              />
              <input
                className="border rounded px-2 py-1"
                placeholder="Available"
                type="number"
                min="1"
                value={newEquipment.available}
                onChange={e => setNewEquipment({ ...newEquipment, available: e.target.value })}
                required
              />
              <input
                className="border rounded px-2 py-1"
                placeholder="Expiry Date"
                type="date"
                value={newEquipment.expires}
                onChange={e => setNewEquipment({ ...newEquipment, expires: e.target.value })}
                required
              />
              <input
                className="border rounded px-2 py-1"
                placeholder="Service Date"
                type="date"
                value={newEquipment.service}
                onChange={e => setNewEquipment({ ...newEquipment, service: e.target.value })}
                required
              />
              <select
                className="border rounded px-2 py-1"
                value={newEquipment.repair}
                onChange={e => setNewEquipment({ ...newEquipment, repair: e.target.value })}
              >
                <option value="No">No</option>
                <option value="Yes">Yes</option>
              </select>
              <Button type="submit" className="col-span-5 md:col-span-1">Add</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
