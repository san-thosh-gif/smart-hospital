import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export default function BedBooking() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container"><h1 className="text-3xl font-bold">Bed Booking</h1></div>
      </div>
      <div className="container py-8">
        <Card><CardHeader><CardTitle>Real-time bed availability across all wards</CardTitle></CardHeader></Card>
      </div>
    </div>
  );
}
