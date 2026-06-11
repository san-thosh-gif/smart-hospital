import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const requisitions = [
  { item: "Syringes", qty: 500, status: "Approved" },
  { item: "Gloves", qty: 2000, status: "Pending" },
];

const purchaseOrders = [
  { po: "PO-2025-001", item: "Syringes", qty: 500, vendor: "MedSupplies Inc.", status: "Ordered" },
  { po: "PO-2025-002", item: "Gloves", qty: 2000, vendor: "SafeHands Ltd.", status: "Draft" },
];

const stockUpdates = [
  { item: "Syringes", stock: 1200 },
  { item: "Gloves", stock: 3500 },
];

const vendorInvoices = [
  { vendor: "MedSupplies Inc.", invoice: "INV-1001", amount: "$1,200", status: "Paid" },
  { vendor: "SafeHands Ltd.", invoice: "INV-1002", amount: "$2,500", status: "Pending" },
];

const alerts = [
  { message: "Stock for Gloves below threshold!", type: "warning" },
  { message: "Regulatory submission due next week.", type: "info" },
];

const regulatory = [
  { submission: "Medical Device Import", date: "2025-10-15", status: "Submitted" },
  { submission: "Pharma Stock Report", date: "2025-10-20", status: "Pending" },
];

export default function SupplyChainManagement() {
  return (
    <div className="max-w-3xl mx-auto py-8">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Supply Chain Management</CardTitle>
        </CardHeader>
        <CardContent>
          <h3 className="font-semibold mb-2">Requisitions</h3>
          <ul className="mb-4 grid md:grid-cols-2 gap-2">
            {requisitions.map((r, i) => (
              <li key={i} className="flex items-center gap-2">
                <Badge>{r.item}</Badge>
                <span>Qty: {r.qty}</span>
                <span className={r.status === "Approved" ? "text-green-600" : "text-yellow-600"}>{r.status}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Purchase Orders</h3>
          <ul className="mb-4">
            {purchaseOrders.map((p, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span>{p.po}</span>
                <span>{p.item}</span>
                <span>Qty: {p.qty}</span>
                <span>{p.vendor}</span>
                <span className={p.status === "Ordered" ? "text-green-600" : "text-yellow-600"}>{p.status}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Stock Updates</h3>
          <ul className="mb-4">
            {stockUpdates.map((s, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span>{s.item}</span>
                <span className="text-primary font-bold">Stock: {s.stock}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Vendor Invoices</h3>
          <ul className="mb-4">
            {vendorInvoices.map((v, i) => (
              <li key={i} className="flex gap-4 text-sm">
                <span>{v.vendor}</span>
                <span>{v.invoice}</span>
                <span>{v.amount}</span>
                <span className={v.status === "Paid" ? "text-green-600" : "text-yellow-600"}>{v.status}</span>
              </li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Purchase Order & Stock Reports, Alerts</h3>
          <ul className="mb-4">
            {alerts.map((a, i) => (
              <li key={i} className={a.type === "warning" ? "text-yellow-600" : "text-blue-600"}>{a.message}</li>
            ))}
          </ul>
          <h3 className="font-semibold mb-2">Regulatory Submissions</h3>
          <ul>
            {regulatory.map((r, i) => (
              <li key={i} className="flex gap-4 text-xs text-muted-foreground">
                <span>{r.submission}</span>
                <span>{r.date}</span>
                <span className={r.status === "Submitted" ? "text-green-600" : "text-yellow-600"}>{r.status}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
