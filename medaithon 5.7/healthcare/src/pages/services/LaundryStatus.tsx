import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { logFormSubmission } from "@/lib/api";

// Dummy laundry data for demonstration
const laundryRecords: Record<string, "washed" | "unwashed"> = {
  "UHID123": "washed",
  "UHID456": "unwashed",
  "UHID789": "washed",
};

export default function LaundryStatus() {
  const [uhid, setUhid] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  async function handleCheckStatus(e: React.FormEvent) {
    e.preventDefault();
    const result = laundryRecords[uhid] || "unwashed";
    setStatus(result);
    try {
      await logFormSubmission("laundry-status-check", { uhid, result });
    } catch (error) {
      console.error("Failed to store laundry status check:", error);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container py-12">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Laundry Status</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCheckStatus} className="space-y-4">
              <div>
                <label className="block mb-1 font-medium">Enter UHID</label>
                <input
                  type="text"
                  value={uhid}
                  onChange={e => setUhid(e.target.value)}
                  required
                  className="w-full border rounded px-3 py-2"
                  placeholder="e.g., UHID123"
                />
              </div>
              <button type="submit" className="bg-primary text-white px-4 py-2 rounded">Check Status</button>
            </form>
            {status && (
              <div className="mt-6">
                <span className="font-bold">Cloth Status: </span>
                <span className={
                  status === "washed"
                    ? "bg-green-500 text-white px-2 py-1 rounded"
                    : "bg-red-500 text-white px-2 py-1 rounded"
                }>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
