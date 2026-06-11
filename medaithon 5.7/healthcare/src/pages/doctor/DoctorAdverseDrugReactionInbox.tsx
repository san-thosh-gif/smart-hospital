import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const ADR_STORE_KEY = "adr_reports";

export default function DoctorAdverseDrugReactionInbox() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem(ADR_STORE_KEY) || "[]");
    setReports(data);
  }, []);

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Adverse Drug Reaction Consents</CardTitle>
        </CardHeader>
        <CardContent>
          {reports.length === 0 ? (
            <div className="text-muted-foreground">No ADR consents received yet.</div>
          ) : (
            <ul className="space-y-4">
              {reports.map((r, i) => (
                <li key={i} className="border-b pb-2">
                  <div className="font-semibold">Patient: {r.patient}</div>
                  <div>Doctor: {r.doctor}</div>
                  <div className="text-sm text-muted-foreground">{r.date && new Date(r.date).toLocaleString()}</div>
                  <div className="mt-1">Reaction: {r.reaction}</div>
                  <div className="mt-1 text-green-600">Consent: {r.consent ? "Given" : "Not Given"}</div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
