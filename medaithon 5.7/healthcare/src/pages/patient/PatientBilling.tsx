import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, CreditCard, Download, Search } from "lucide-react";
import { toast } from "sonner";

export default function PatientBilling() {
  const navigate = useNavigate();
  const uhid = localStorage.getItem("patient_uhid") || "UHID001";
  const [searchUhid, setSearchUhid] = useState(uhid);

  const bills = [
    { id: "INV-2025-001", date: "2025-01-10", description: "Cardiology Consultation", amount: 2500, status: "Paid" },
    { id: "INV-2025-002", date: "2025-01-12", description: "Lab Tests - Complete Blood Count", amount: 1200, status: "Pending" },
    { id: "INV-2025-003", date: "2025-01-14", description: "X-Ray Chest", amount: 800, status: "Pending" },
  ];

  const handlePayment = (billId: string, amount: number) => {
    toast.success(`Payment of ₹${amount} initiated for ${billId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container">
          <Button variant="ghost" className="text-white hover:bg-white/10 mb-4" onClick={() => navigate("/patient/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold">Billing & Payments</h1>
          <p className="text-white/90">UHID: {uhid}</p>
        </div>
      </div>

      <div className="container py-8">
        {/* Search Bills */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Search Bills by UHID</CardTitle>
            <CardDescription>Enter UHID to view associated bills</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="search-uhid">UHID</Label>
                <Input
                  id="search-uhid"
                  placeholder="Enter UHID"
                  value={searchUhid}
                  onChange={(e) => setSearchUhid(e.target.value)}
                />
              </div>
              <Button variant="hero" className="mt-auto">
                <Search className="mr-2 h-4 w-4" />
                Search
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Bills List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Your Bills</h2>
          {bills.map((bill) => (
            <Card key={bill.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{bill.id}</CardTitle>
                    <CardDescription>{bill.description}</CardDescription>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    bill.status === "Paid" ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
                  }`}>
                    {bill.status}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Date: {bill.date}</p>
                    <p className="text-2xl font-bold text-primary">₹{bill.amount}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                    {bill.status === "Pending" && (
                      <Button variant="hero" onClick={() => handlePayment(bill.id, bill.amount)}>
                        <CreditCard className="mr-2 h-4 w-4" />
                        Pay Now
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Payment Summary */}
        <Card className="mt-8 bg-muted/30">
          <CardHeader>
            <CardTitle>Payment Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Total Bills:</span>
                <span className="font-semibold">{bills.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Paid:</span>
                <span className="font-semibold text-success">₹{bills.filter(b => b.status === "Paid").reduce((sum, b) => sum + b.amount, 0)}</span>
              </div>
              <div className="flex justify-between">
                <span>Pending:</span>
                <span className="font-semibold text-warning">₹{bills.filter(b => b.status === "Pending").reduce((sum, b) => sum + b.amount, 0)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
