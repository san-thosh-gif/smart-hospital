import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function OTBooking() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container"><h1 className="text-3xl font-bold">Operation Theatre Booking</h1></div>
      </div>
      <div className="container py-8">
        <Card><CardHeader><CardTitle>OT Availability & Booking</CardTitle></CardHeader><CardContent><p>Case bookings, staff assignments, intra-op records</p></CardContent></Card>
      </div>
    </div>
  );
}
