import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const referrals = [
  { company: "ABC Corp", referred: 12, status: "Active" },
  { company: "XYZ Ltd", referred: 7, status: "Pending" },
];

const performance = [
  { company: "ABC Corp", revenue: "$12,000", lastMonth: "$10,500" },
  { company: "XYZ Ltd", revenue: "$7,800", lastMonth: "$8,200" },
];

const agreements = [
  { company: "ABC Corp", file: "abc_agreement.pdf", status: "Verified" },
  { company: "XYZ Ltd", file: "xyz_agreement.pdf", status: "Pending" },
];

const compliance = [
  { company: "ABC Corp", check: "KYC", status: "Compliant" },
  { company: "XYZ Ltd", check: "KYC", status: "Pending" },
];

const alerts = [
  { message: "Revenue alert: ABC Corp up 15%", type: "success" },
  { message: "Agreement pending for XYZ Ltd", type: "warning" },
];

export default function CorporateTieUp() {
  return (
    <div className="max-w-3xl mx-auto py-8">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Corporate Tie Up</CardTitle>
        </CardHeader>
        <CardContent>
          <h3 className="font-semibold mb-2">Referral Management</h3>
          <ul className="mb-4 grid md:grid-cols-2 gap-2">
            {referrals.map((r, i) => (
              <li key={i} className="flex items-center gap-2">
                <Badge>{r.company}</Badge>
                <span>Referred: {r.referred}</span>
                <span className={r.status === "Active" ? "text-green-600" : "text-yellow-600"}>{r.status}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Performance Data</h3>
          <ul className="mb-4">
            {performance.map((p, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span>{p.company}</span>
                <span>Revenue: {p.revenue}</span>
                <span>Last Month: {p.lastMonth}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Agreement Uploads</h3>
          <ul className="mb-4">
            {agreements.map((a, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span>{a.company}</span>
                <span>{a.file}</span>
                <span className={a.status === "Verified" ? "text-green-600" : "text-yellow-600"}>{a.status}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Compliance Checks</h3>
          <ul className="mb-4">
            {compliance.map((c, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span>{c.company}</span>
                <span>{c.check}</span>
                <span className={c.status === "Compliant" ? "text-green-600" : "text-yellow-600"}>{c.status}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Status Updates, Reports & Revenue Alerts</h3>
          <ul>
            {alerts.map((a, i) => (
              <li key={i} className={a.type === "success" ? "text-green-600" : "text-yellow-600"}>{a.message}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
