import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, ArrowLeft, Clock, User } from "lucide-react";
import { toast } from "sonner";
import { logFormSubmission } from "@/lib/api";

export default function PatientAppointments() {
  const navigate = useNavigate();
  const uhid = localStorage.getItem("patient_uhid") || "UHID001";

  const appointments = [
    { id: 1, doctor: "Dr. Sarah Johnson", specialty: "Cardiology", date: "2025-01-15", time: "10:00 AM", status: "Confirmed" },
    { id: 2, doctor: "Dr. Michael Chen", specialty: "Neurology", date: "2025-01-20", time: "2:30 PM", status: "Pending" },
  ];

  const [department, setDepartment] = useState("");
  const [doctor, setDoctor] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!department || !doctor || !preferredDate || !preferredTime) {
      toast.error("Please select department, doctor, date, and time.");
      return;
    }

    setIsSubmitting(true);
    try {
      await logFormSubmission("patient-book-appointment", {
        uhid,
        department,
        doctor,
        preferredDate,
        preferredTime,
      });
      toast.success("Appointment booked successfully!");
      setDepartment("");
      setDoctor("");
      setPreferredDate("");
      setPreferredTime("");
    } catch (error) {
      console.error("Failed to store appointment request:", error);
      toast.error("Unable to book appointment right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container">
          <Button variant="ghost" className="text-white hover:bg-white/10 mb-4" onClick={() => navigate("/patient/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold">Appointments</h1>
          <p className="text-white/90">UHID: {uhid}</p>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Book New Appointment */}
          <Card>
            <CardHeader>
              <CardTitle>Book New Appointment</CardTitle>
              <CardDescription>Schedule a consultation with our specialists</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleBookAppointment} className="space-y-4">
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Select value={department} onValueChange={setDepartment}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cardiology">Cardiology</SelectItem>
                      <SelectItem value="neurology">Neurology</SelectItem>
                      <SelectItem value="orthopedics">Orthopedics</SelectItem>
                      <SelectItem value="pediatrics">Pediatrics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Doctor</Label>
                  <Select value={doctor} onValueChange={setDoctor}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select doctor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dr-sarah">Dr. Sarah Johnson</SelectItem>
                      <SelectItem value="dr-michael">Dr. Michael Chen</SelectItem>
                      <SelectItem value="dr-emily">Dr. Emily Davis</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Preferred Date</Label>
                  <Input type="date" value={preferredDate} onChange={(e) => setPreferredDate(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Preferred Time</Label>
                  <Select value={preferredTime} onValueChange={setPreferredTime}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="09:00">09:00 AM</SelectItem>
                      <SelectItem value="10:00">10:00 AM</SelectItem>
                      <SelectItem value="11:00">11:00 AM</SelectItem>
                      <SelectItem value="14:00">02:00 PM</SelectItem>
                      <SelectItem value="15:00">03:00 PM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button type="submit" variant="hero" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Booking..." : "Book Appointment"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Upcoming Appointments */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Upcoming Appointments</h2>
            {appointments.map((appointment) => (
              <Card key={appointment.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <User className="h-5 w-5 text-primary" />
                        {appointment.doctor}
                      </CardTitle>
                      <CardDescription>{appointment.specialty}</CardDescription>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      appointment.status === "Confirmed" ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
                    }`}>
                      {appointment.status}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {appointment.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {appointment.time}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
