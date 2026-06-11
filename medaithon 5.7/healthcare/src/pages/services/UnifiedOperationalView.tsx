import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const admissions = [
  { date: "2025-10-20", count: 32 },
  { date: "2025-10-21", count: 28 },
];

const billing = [
  { date: "2025-10-20", transactions: 120, total: "$15,000" },
  { date: "2025-10-21", transactions: 110, total: "$13,800" },
];

const hrData = [
  { staff: "Doctors", count: 45 },
  { staff: "Nurses", count: 120 },
  { staff: "Support", count: 60 },
];

const qualityIncidents = [
  { type: "Fall", count: 1 },
  { type: "Medication Error", count: 2 },
];

const complianceMetrics = [
  { metric: "Fire Safety", status: "Compliant" },
  { metric: "Bio Medical Waste", status: "Compliant" },
];

const alerts = [
  { message: "Admissions spike forecasted for next week!", type: "warning" },
  { message: "Pending HR compliance review.", type: "info" },
];

const forecasts = [
  { area: "Admissions", forecast: "+10%" },
  { area: "Billing", forecast: "+5%" },
];

export default function UnifiedOperationalView() {
  return (
    <div className="max-w-3xl mx-auto py-8">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Unified Operational View</CardTitle>
        </CardHeader>
        <CardContent>
          <h3 className="font-semibold mb-2">Admissions</h3>
          <ul className="mb-4 grid md:grid-cols-2 gap-2">
            {admissions.map((a, i) => (
              <li key={i} className="flex items-center gap-2">
                <Badge>{a.date}</Badge>
                <span className="ml-auto text-primary font-bold">{a.count} admissions</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Billing Transactions</h3>
          <ul className="mb-4">
            {billing.map((b, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span>{b.date}</span>
                <span>{b.transactions} txns</span>
                <span className="text-green-600">{b.total}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">HR Data</h3>
          <ul className="mb-4">
            {hrData.map((h, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span>{h.staff}</span>
                <span className="text-primary font-bold">{h.count}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Quality Incidents</h3>
          <ul className="mb-4">
            {qualityIncidents.map((q, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span>{q.type}</span>
                <span className="text-red-600">{q.count}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Compliance Metrics</h3>
          <ul className="mb-4">
            {complianceMetrics.map((c, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span>{c.metric}</span>
                <span className="text-green-600">{c.status}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Dashboards, Reports, Alerts & Forecasts</h3>
          <ul className="mb-4">
            {alerts.map((a, i) => (
              <li key={i} className={a.type === "warning" ? "text-yellow-600" : "text-blue-600"}>{a.message}</li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Forecasts</h3>
          <ul>
            {forecasts.map((f, i) => (
              <li key={i} className="flex gap-4 text-xs text-muted-foreground">
                <span>{f.area}</span>
                <span>{f.forecast}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
