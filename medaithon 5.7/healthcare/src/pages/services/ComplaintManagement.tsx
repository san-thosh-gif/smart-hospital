import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function ComplaintManagement() {
  const handleSubmit = () => toast.success("Complaint registered successfully!");

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container"><h1 className="text-3xl font-bold">Complaint & Query Management</h1></div>
      </div>
      <div className="container py-8">
        <Card><CardHeader><CardTitle>AI-Driven Complaint Portal</CardTitle></CardHeader><CardContent className="space-y-4"><Textarea placeholder="Describe your issue..." /><Button variant="hero" onClick={handleSubmit}>Submit Complaint</Button></CardContent></Card>
      </div>
    </div>
  );
}
