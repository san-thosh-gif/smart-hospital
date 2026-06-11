import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const licenses = [
  { name: "NABH", cert: "National Accreditation Board for Hospitals", valid: "2023-2026" },
  { name: "NABL", cert: "National Accreditation Board for Testing and Calibration Laboratories", valid: "2024-2027" },
  { name: "NIRF", cert: "National Institutional Ranking Framework", valid: "2025" },
  { name: "NMC", cert: "National Medical Commission", valid: "2022-2027" },
  { name: "NACC", cert: "National Assessment and Accreditation Council", valid: "2023-2028" },
];

const audits = [
  { schedule: "Q1 2025", type: "Internal", status: "Completed" },
  { schedule: "Q2 2025", type: "External", status: "Scheduled" },
  { schedule: "Q3 2025", type: "Internal", status: "Pending" },
];

const compliance = [
  { area: "Fire Safety", status: "Compliant", evidence: "Fire drill log, extinguisher checks" },
  { area: "Bio Medical Waste", status: "Compliant", evidence: "Waste logs, vendor receipts" },
  { area: "Patient Data Privacy", status: "Compliant", evidence: "Audit report, staff training" },
];

const training = [
  { topic: "Hand Hygiene", date: "2025-03-10", attendees: 120, evidence: "Photos, attendance sheet" },
  { topic: "Emergency Response", date: "2025-04-15", attendees: 80, evidence: "Drill video, sign-in" },
];

export default function DigitalAccreditation() {
  return (
    <div className="max-w-3xl mx-auto py-8">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Digital Accreditation & Compliance</CardTitle>
        </CardHeader>
        <CardContent>
          <h3 className="font-semibold mb-2">Licenses & Certificates</h3>
          <ul className="mb-4 grid md:grid-cols-2 gap-2">
            {licenses.map((l, i) => (
              <li key={i} className="flex items-center gap-2">
                <Badge>{l.name}</Badge>
                <span>{l.cert}</span>
                <span className="ml-auto text-xs text-muted-foreground">Valid: {l.valid}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Audit Schedules</h3>
          <ul className="mb-4">
            {audits.map((a, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span>{a.schedule}</span>
                <span>{a.type}</span>
                <span className={a.status === "Completed" ? "text-green-600" : "text-yellow-600"}>{a.status}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Compliance Data</h3>
          <ul className="mb-4">
            {compliance.map((c, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span>{c.area}</span>
                <span className="text-green-600">{c.status}</span>
                <span className="text-xs text-muted-foreground">Evidence: {c.evidence}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Training Log & Evidence</h3>
          <ul>
            {training.map((t, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span>{t.topic}</span>
                <span>{t.date}</span>
                <span>Attendees: {t.attendees}</span>
                <span className="text-xs text-muted-foreground">Evidence: {t.evidence}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
