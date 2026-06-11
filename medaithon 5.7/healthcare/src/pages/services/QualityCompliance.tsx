import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const qualityMetrics = [
  { metric: "Patient Satisfaction", value: "92%" },
  { metric: "Infection Rate", value: "0.8%" },
  { metric: "Readmission Rate", value: "3.2%" },
];

const incidentReports = [
  { id: 1, type: "Fall", date: "2025-10-01", status: "Resolved" },
  { id: 2, type: "Medication Error", date: "2025-10-10", status: "Open" },
];

const complianceData = [
  { area: "Fire Safety", status: "Compliant" },
  { area: "Bio Medical Waste", status: "Compliant" },
  { area: "Patient Data Privacy", status: "Compliant" },
];

const regulatoryUpdates = [
  { update: "NMC new guidelines on patient consent", date: "2025-09-15" },
  { update: "NABL audit schedule announced", date: "2025-10-05" },
];

const alerts = [
  { message: "Upcoming NABH audit in 2 weeks!", type: "warning" },
  { message: "Incident report pending review.", type: "info" },
];

const auditTrails = [
  { action: "Incident report created", user: "nurse1", date: "2025-10-01" },
  { action: "Compliance data updated", user: "admin2", date: "2025-10-10" },
];

export default function QualityCompliance() {
  return (
    <div className="max-w-3xl mx-auto py-8">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Quality & Compliance Dashboard</CardTitle>
        </CardHeader>
        <CardContent>
          <h3 className="font-semibold mb-2">Quality Metrics</h3>
          <ul className="mb-4 grid md:grid-cols-2 gap-2">
            {qualityMetrics.map((q, i) => (
              <li key={i} className="flex items-center gap-2">
                <Badge>{q.metric}</Badge>
                <span className="ml-auto text-primary font-bold">{q.value}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Incident Reports</h3>
          <ul className="mb-4">
            {incidentReports.map((r) => (
              <li key={r.id} className="flex gap-4 text-sm">
                <span>{r.type}</span>
                <span>{r.date}</span>
                <span className={r.status === "Resolved" ? "text-green-600" : "text-yellow-600"}>{r.status}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Compliance Data</h3>
          <ul className="mb-4">
            {complianceData.map((c, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span>{c.area}</span>
                <span className="text-green-600">{c.status}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Regulatory Updates</h3>
          <ul className="mb-4">
            {regulatoryUpdates.map((u, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span>{u.update}</span>
                <span className="text-xs text-muted-foreground">{u.date}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Dashboards, Reports & Alerts</h3>
          <ul className="mb-4">
            {alerts.map((a, i) => (
              <li key={i} className={a.type === "warning" ? "text-yellow-600" : "text-blue-600"}>{a.message}</li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Audit Trails</h3>
          <ul>
            {auditTrails.map((a, i) => (
              <li key={i} className="flex gap-4 text-xs text-muted-foreground">
                <span>{a.action}</span>
                <span>{a.user}</span>
                <span>{a.date}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
