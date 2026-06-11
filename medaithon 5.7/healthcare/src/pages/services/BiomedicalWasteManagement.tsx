import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { toast } from "../../components/ui/sonner";

const initialWards = [
  { name: "Ward A", binFilled: false, cleaned: false },
  { name: "Ward B", binFilled: false, cleaned: false },
  { name: "Ward C", binFilled: false, cleaned: false },
  { name: "ICU", binFilled: false, cleaned: false },
  { name: "OT", binFilled: false, cleaned: false },
];

export default function BiomedicalWasteManagement() {
  const [wards, setWards] = useState(initialWards);
  const [notifications, setNotifications] = useState<string[]>([]);

  const reportFilledBin = (index: number) => {
    const updated = wards.map((w, i) => i === index ? { ...w, binFilled: true, cleaned: false } : w);
    setWards(updated);
    setNotifications((n) => [
      ...n,
      `Alert: Waste bin filled in ${wards[index].name}. Housekeeping notified!`,
    ]);
    toast.warning(`Waste bin filled in ${wards[index].name}. Housekeeping notified!`);
  };

  const markCleaned = (index: number) => {
    const updated = wards.map((w, i) => i === index ? { ...w, binFilled: false, cleaned: true } : w);
    setWards(updated);
    setNotifications((n) => [
      ...n,
      `Checklist: ${wards[index].name} waste bin cleaned.`,
    ]);
    toast.success(`${wards[index].name} waste bin cleaned.`);
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Housekeeping Bio Medical Waste Management</CardTitle>
          <p className="text-muted-foreground text-sm mt-2">
            Report filled waste bins in specific wards. Housekeeping will be alerted and can mark bins as cleaned.
          </p>
        </CardHeader>
        <CardContent>
          <h3 className="font-semibold mb-2">Ward Waste Bin Status</h3>
          <div className="space-y-4 mb-6">
            {wards.map((ward, i) => (
              <div key={ward.name} className="flex items-center gap-4 p-3 rounded border bg-muted/30">
                <div className="flex-1">
                  <span className="font-medium">{ward.name}</span>
                  {ward.binFilled && !ward.cleaned && (
                    <span className="ml-2 text-warning font-semibold">(Filled - Needs Cleaning)</span>
                  )}
                  {ward.cleaned && (
                    <span className="ml-2 text-green-600 font-semibold">(Cleaned)</span>
                  )}
                </div>
                {!ward.binFilled && !ward.cleaned && (
                  <Button size="sm" onClick={() => reportFilledBin(i)} variant="destructive">Report Filled</Button>
                )}
                {ward.binFilled && !ward.cleaned && (
                  <Button size="sm" onClick={() => markCleaned(i)} variant="success">Mark Cleaned</Button>
                )}
              </div>
            ))}
          </div>
          <h3 className="font-semibold mb-2">Notification & Checklist</h3>
          <ul className="list-disc pl-6 text-sm">
            {notifications.length === 0 && <li>No notifications yet.</li>}
            {notifications.map((n, i) => (
              <li key={i}>{n}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
