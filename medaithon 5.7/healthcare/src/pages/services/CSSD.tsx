import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/sonner";
import { logFormSubmission } from "@/lib/api";

const DeliveryInfo = [
  { id: 1, instrument: "Scalpel Set", status: "Delivered", time: "10:30 AM" },
  { id: 2, instrument: "Surgical Tray", status: "Pending", time: "--" },
];

export default function CSSDPage() {
  const [request, setRequest] = useState("");
  const [scan, setScan] = useState("");
  const [cycle, setCycle] = useState("");
  const [delivery, setDelivery] = useState("");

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
          <CardTitle>CSSD Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="flex gap-2"
            onSubmit={(e) =>
              handleSimpleSubmit(
                e,
                "cssd-request",
                { request },
                "Request submitted!",
                () => setRequest("")
              )
            }
          >
            <Input placeholder="Request for instrument sterilization..." value={request} onChange={e => setRequest(e.target.value)} required />
            <Button type="submit">Submit</Button>
          </form>
        </CardContent>
      </Card>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Instrument Scan</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="flex gap-2"
            onSubmit={(e) =>
              handleSimpleSubmit(
                e,
                "cssd-instrument-scan",
                { scan },
                "Instrument scanned!",
                () => setScan("")
              )
            }
          >
            <Input placeholder="Scan instrument barcode..." value={scan} onChange={e => setScan(e.target.value)} required />
            <Button type="submit">Scan</Button>
          </form>
        </CardContent>
      </Card>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Cycle Parameters</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="flex gap-2"
            onSubmit={(e) =>
              handleSimpleSubmit(
                e,
                "cssd-cycle-parameters",
                { cycle },
                "Cycle parameters saved!",
                () => setCycle("")
              )
            }
          >
            <Input placeholder="Enter cycle parameters..." value={cycle} onChange={e => setCycle(e.target.value)} required />
            <Button type="submit">Save</Button>
          </form>
        </CardContent>
      </Card>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Delivery Verification</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="flex gap-2"
            onSubmit={(e) =>
              handleSimpleSubmit(
                e,
                "cssd-delivery-verification",
                { delivery },
                "Delivery verified!",
                () => setDelivery("")
              )
            }
          >
            <Input placeholder="Enter delivery code..." value={delivery} onChange={e => setDelivery(e.target.value)} required />
            <Button type="submit">Verify</Button>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Delivery Tracking & Delivered Information</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {DeliveryInfo.map(info => (
              <li key={info.id} className="flex justify-between border-b pb-1">
                <span>{info.instrument}</span>
                <span className={info.status === "Delivered" ? "text-green-600" : "text-yellow-600"}>{info.status}</span>
                <span>{info.time}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
