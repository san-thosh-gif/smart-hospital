import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/sonner";
import { logFormSubmission } from "@/lib/api";

const PickupDeliveries = [
  { id: 1, item: "Bedsheet", type: "Soiled", status: "Picked Up", time: "9:00 AM" },
  { id: 2, item: "Uniform", type: "Clean", status: "Delivered", time: "11:00 AM" },
];

export default function LaundryPage() {
  const [request, setRequest] = useState("");
  const [quantity, setQuantity] = useState("");
  const [soiledScan, setSoiledScan] = useState("");
  const [cleanScan, setCleanScan] = useState("");
  const [damage, setDamage] = useState("");

  async function handleSimpleSubmit(
    event: React.FormEvent<HTMLFormElement>,
    formName: string,
    payload: Record<string, unknown>,
    successMessage: string,
    resetFn: () => void
  ) {
    event.preventDefault();
    try {
      await logFormSubmission(formName, payload);
      toast.success(successMessage);
      resetFn();
    } catch (error) {
      console.error(`Failed to store ${formName}:`, error);
      toast.error("Unable to save this entry. Please try again.");
    }
  }

  return (
    <div className="max-w-3xl mx-auto py-8">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Laundry Request</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="flex gap-2"
            onSubmit={(e) =>
              handleSimpleSubmit(
                e,
                "laundry-request",
                { request },
                "Laundry request submitted!",
                () => setRequest("")
              )
            }
          >
            <Input placeholder="Request laundry service..." value={request} onChange={e => setRequest(e.target.value)} required />
            <Button type="submit">Submit</Button>
          </form>
        </CardContent>
      </Card>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Quantity</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="flex gap-2"
            onSubmit={(e) =>
              handleSimpleSubmit(
                e,
                "laundry-quantity",
                { quantity },
                "Quantity recorded!",
                () => setQuantity("")
              )
            }
          >
            <Input placeholder="Enter quantity..." value={quantity} onChange={e => setQuantity(e.target.value)} required />
            <Button type="submit">Save</Button>
          </form>
        </CardContent>
      </Card>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Item Scan (Soiled)</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="flex gap-2"
            onSubmit={(e) =>
              handleSimpleSubmit(
                e,
                "laundry-soiled-item",
                { soiledScan },
                "Soiled item scanned!",
                () => setSoiledScan("")
              )
            }
          >
            <Input placeholder="Scan soiled item..." value={soiledScan} onChange={e => setSoiledScan(e.target.value)} required />
            <Button type="submit">Scan</Button>
          </form>
        </CardContent>
      </Card>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Item Scan (Clean)</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="flex gap-2"
            onSubmit={(e) =>
              handleSimpleSubmit(
                e,
                "laundry-clean-item",
                { cleanScan },
                "Clean item scanned!",
                () => setCleanScan("")
              )
            }
          >
            <Input placeholder="Scan clean item..." value={cleanScan} onChange={e => setCleanScan(e.target.value)} required />
            <Button type="submit">Scan</Button>
          </form>
        </CardContent>
      </Card>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Delivery Confirmation</CardTitle>
        </CardHeader>
        <CardContent>
          <Button onClick={() => toast.success("Delivery confirmed!")}>Confirm Delivery</Button>
        </CardContent>
      </Card>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Damage Report</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="flex gap-2"
            onSubmit={(e) =>
              handleSimpleSubmit(
                e,
                "laundry-damage-report",
                { damage },
                "Damage reported!",
                () => setDamage("")
              )
            }
          >
            <Input placeholder="Describe damage..." value={damage} onChange={e => setDamage(e.target.value)} required />
            <Button type="submit">Report</Button>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Pickup & Delivery Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {PickupDeliveries.map(info => (
              <li key={info.id} className="flex justify-between border-b pb-1">
                <span>{info.item} ({info.type})</span>
                <span className={info.status === "Delivered" ? "text-green-600" : "text-blue-600"}>{info.status}</span>
                <span>{info.time}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
