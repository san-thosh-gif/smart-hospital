import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";

// Mock data for demonstration
const ambulances = [
  {
    id: "AMB001",
    status: "Available",
    gps: "12.9716, 77.5946",
    patientVitals: null,
    updates: ["Ready for dispatch"]
  },
  {
    id: "AMB002",
    status: "Booked",
    gps: "12.9721, 77.5950",
    patientVitals: { bp: "120/80", pulse: 80, spo2: 98 },
    updates: ["Dispatched", "Reached patient location", "Patient onboard"]
  },
];

export default function AmbulanceDispatch() {
  const available = ambulances.filter(a => a.status === "Available").length;
  const booked = ambulances.filter(a => a.status === "Booked").length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="bg-gradient-hero text-white py-12">
        <div className="container">
          <h1 className="text-4xl font-bold mb-2">Ambulance Dispatch Management</h1>
          <p className="text-xl">Live ambulance status, GPS, patient vitals, and updates</p>
        </div>
      </div>
      <div className="container py-8 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
            <CardDescription>
              Available: <b>{available}</b> | Booked: <b>{booked}</b>
            </CardDescription>
          </CardHeader>
        </Card>
        {ambulances.map((amb, i) => (
          <Card key={i} className="mb-8">
            <CardHeader>
              <CardTitle className="text-xl">Ambulance {amb.id}</CardTitle>
              <CardDescription>Status: <b>{amb.status}</b></CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-2">GPS Coordinates: <span className="font-mono">{amb.gps}</span></div>
              {amb.patientVitals ? (
                <div className="mb-2">
                  <div>Patient Vitals:</div>
                  <ul className="ml-4 list-disc">
                    <li>BP: {amb.patientVitals.bp}</li>
                    <li>Pulse: {amb.patientVitals.pulse}</li>
                    <li>SpO2: {amb.patientVitals.spo2}</li>
                  </ul>
                </div>
              ) : (
                <div className="mb-2 text-muted-foreground">No patient onboard</div>
              )}
              <div>
                <div>Status Updates:</div>
                <ul className="ml-4 list-disc">
                  {amb.updates.map((u, idx) => <li key={idx}>{u}</li>)}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
