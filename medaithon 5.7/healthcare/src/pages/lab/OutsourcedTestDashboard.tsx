import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { toast } from "../../components/ui/sonner";
import { Button } from "../../components/ui/button";

// Dummy PDF records for demonstration
const outsourcedReports = [
  {
    patient: "John Doe",
    lab: "Apollo Diagnostics",
    fhirObservation: true,
    file: "john-doe-apollo.pdf",
  },
  {
    patient: "Jane Smith",
    lab: "SRL Labs",
    fhirObservation: true,
    file: "jane-smith-srl.pdf",
  },
  {
    patient: "Sam Wilson",
    lab: "Unknown Lab",
    fhirObservation: false,
    file: "sam-wilson-unknown.pdf",
  },
];

export default function OutsourcedTestDashboard() {
  const [labUser, setLabUser] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("lab_user");
    if (!user) {
      toast.error("Please login as technical lab team.");
      window.location.href = "/outsourced-test-login";
    } else {
      setLabUser(user);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Outsourced Test Reports</CardTitle>
            <div className="text-muted-foreground mt-2">Welcome, <span className="font-bold">{labUser}</span></div>
          </CardHeader>
          <CardContent>
            <h3 className="font-semibold text-lg mb-2">Authorised Lab Reports (FHIR Observation Only)</h3>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full text-sm border rounded-lg">
                <thead>
                  <tr className="bg-muted">
                    <th className="p-2">Patient</th>
                    <th className="p-2">Lab</th>
                    <th className="p-2">FHIR Observation</th>
                    <th className="p-2">PDF Report</th>
                  </tr>
                </thead>
                <tbody>
                  {outsourcedReports.filter(r => r.fhirObservation).map((r, i) => (
                    <tr key={i} className="even:bg-muted/20">
                      <td className="p-2 font-medium">{r.patient}</td>
                      <td className="p-2">{r.lab}</td>
                      <td className="p-2 text-green-600 font-bold">Yes</td>
                      <td className="p-2">
                        <a
                          href={`/lab-reports/${r.file}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary underline"
                        >
                          View PDF
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="font-semibold text-lg mb-2 mt-8">Rejected/Unauthorised Reports</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm border rounded-lg">
                <thead>
                  <tr className="bg-muted">
                    <th className="p-2">Patient</th>
                    <th className="p-2">Lab</th>
                    <th className="p-2">FHIR Observation</th>
                    <th className="p-2">PDF Report</th>
                  </tr>
                </thead>
                <tbody>
                  {outsourcedReports.filter(r => !r.fhirObservation).map((r, i) => (
                    <tr key={i} className="even:bg-muted/20">
                      <td className="p-2 font-medium">{r.patient}</td>
                      <td className="p-2">{r.lab}</td>
                      <td className="p-2 text-red-600 font-bold">No</td>
                      <td className="p-2">
                        <a
                          href={`/lab-reports/${r.file}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary underline"
                        >
                          View PDF
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
