import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Download, Activity, AlertCircle, CheckCircle } from "lucide-react";

export default function PatientLabRecords() {
  const navigate = useNavigate();
  const uhid = localStorage.getItem("patient_uhid") || "UHID001";

  const labRecords = [
    {
      id: "LAB-001",
      date: "2025-01-12",
      testName: "Complete Blood Count (CBC)",
      status: "Completed",
      results: [
        { parameter: "Hemoglobin", value: "14.5", unit: "g/dL", range: "13.0-17.0", status: "normal" },
        { parameter: "WBC Count", value: "7500", unit: "/µL", range: "4000-11000", status: "normal" },
        { parameter: "Platelet Count", value: "250000", unit: "/µL", range: "150000-450000", status: "normal" },
      ],
    },
    {
      id: "LAB-002",
      date: "2025-01-10",
      testName: "Lipid Profile",
      status: "Completed",
      results: [
        { parameter: "Total Cholesterol", value: "210", unit: "mg/dL", range: "<200", status: "high" },
        { parameter: "HDL Cholesterol", value: "45", unit: "mg/dL", range: ">40", status: "normal" },
        { parameter: "LDL Cholesterol", value: "140", unit: "mg/dL", range: "<100", status: "high" },
        { parameter: "Triglycerides", value: "125", unit: "mg/dL", range: "<150", status: "normal" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container">
          <Button variant="ghost" className="text-white hover:bg-white/10 mb-4" onClick={() => navigate("/patient/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold">Lab Records & Diagnosis</h1>
          <p className="text-white/90">UHID: {uhid}</p>
        </div>
      </div>

      <div className="container py-8">
        <div className="space-y-6">
          {labRecords.map((record) => (
            <Card key={record.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl flex items-center gap-2">
                      <Activity className="h-5 w-5 text-primary" />
                      {record.testName}
                    </CardTitle>
                    <CardDescription className="mt-2">
                      Test ID: {record.id} | Date: {record.date}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-success/20 text-success">
                      {record.status}
                    </span>
                    <Button variant="hero">
                      <Download className="mr-2 h-4 w-4" />
                      Download Report
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Parameter</th>
                        <th className="text-left py-3 px-4">Value</th>
                        <th className="text-left py-3 px-4">Unit</th>
                        <th className="text-left py-3 px-4">Normal Range</th>
                        <th className="text-left py-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {record.results.map((result, index) => (
                        <tr key={index} className="border-b last:border-0">
                          <td className="py-3 px-4 font-medium">{result.parameter}</td>
                          <td className="py-3 px-4">{result.value}</td>
                          <td className="py-3 px-4 text-muted-foreground">{result.unit}</td>
                          <td className="py-3 px-4 text-muted-foreground">{result.range}</td>
                          <td className="py-3 px-4">
                            {result.status === "normal" ? (
                              <div className="flex items-center gap-1 text-success">
                                <CheckCircle className="h-4 w-4" />
                                <span className="text-sm">Normal</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1 text-warning">
                                <AlertCircle className="h-4 w-4" />
                                <span className="text-sm">High</span>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
