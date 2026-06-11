import { Navbar } from "@/components/Navbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { AlertCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { logFormSubmission } from "@/lib/api";

export default function EmergencyServices() {
  // Triage system state
  const [patient, setPatient] = useState({ name: "", age: "", symptoms: "" });
  const [triage, setTriage] = useState<string | null>(null);

  // Simple triage logic based on symptoms keywords
  function classifyTriage(symptoms: string) {
    const s = symptoms.toLowerCase();
    if (s.includes("chest pain") || s.includes("unconscious") || s.includes("severe bleeding")) return "Red";
    if (s.includes("difficulty breathing") || s.includes("fracture") || s.includes("moderate pain")) return "Yellow";
    if (s.includes("minor injury") || s.includes("mild pain") || s.includes("headache")) return "Green";
    return "Unknown";
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setPatient({ ...patient, [e.target.name]: e.target.value });
  }

  async function handleClassify(e: React.FormEvent) {
    e.preventDefault();
    const classification = classifyTriage(patient.symptoms);
    setTriage(classification);
    try {
      await logFormSubmission("emergency-triage", {
        ...patient,
        classification,
      });
    } catch (error) {
      console.error("Failed to store triage classification:", error);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="bg-destructive text-white py-12">
        <div className="container">
          <AlertCircle className="h-16 w-16 mb-4" />
          <h1 className="text-4xl font-bold mb-2">24/7 Emergency Services</h1>
          <p className="text-xl">Immediate medical attention when you need it most</p>
        </div>
      </div>
      <div className="container py-8">
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-destructive/10 border-destructive">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Phone className="h-6 w-6" />
                Emergency Hotline: 108
              </CardTitle>
            </CardHeader>
            <CardContent><p>Available 24/7 for all emergencies</p></CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-shadow border-primary cursor-pointer">
            <Link to="/brought-dead" className="block h-full w-full">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Brought Dead Record System</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Document arrival, assessment, cause of death, code, evidence, and doctor signature. Download death report.</p>
              </CardContent>
            </Link>
          </Card>
        </div>

        {/* Triage System UI */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl">Patient Triage Classification</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleClassify} className="space-y-4">
              <div>
                <label className="block mb-1 font-medium">Name</label>
                <input type="text" name="name" value={patient.name} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
              </div>
              <div>
                <label className="block mb-1 font-medium">Age</label>
                <input type="number" name="age" value={patient.age} onChange={handleChange} required className="w-full border rounded px-3 py-2" />
              </div>
              <div>
                <label className="block mb-1 font-medium">Symptoms</label>
                <textarea name="symptoms" value={patient.symptoms} onChange={handleChange} required className="w-full border rounded px-3 py-2" rows={3} placeholder="Describe symptoms (e.g., chest pain, headache, fracture)" />
              </div>
              <button type="submit" className="bg-destructive text-white px-4 py-2 rounded">Classify</button>
            </form>
            {triage && (
              <div className="mt-6">
                <span className="font-bold">Triage Level: </span>
                <span className={
                  triage === "Red" ? "bg-red-600 text-white px-2 py-1 rounded" :
                  triage === "Yellow" ? "bg-yellow-400 text-black px-2 py-1 rounded" :
                  triage === "Green" ? "bg-green-500 text-white px-2 py-1 rounded" :
                  "bg-gray-300 text-black px-2 py-1 rounded"
                }>{triage}</span>
                <div className="text-sm mt-2">
                  {triage === "Red" && "Immediate attention required (life-threatening)"}
                  {triage === "Yellow" && "Urgent but not immediately life-threatening"}
                  {triage === "Green" && "Minor injuries or conditions"}
                  {triage === "Unknown" && "Unable to classify. Please consult medical staff."}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
