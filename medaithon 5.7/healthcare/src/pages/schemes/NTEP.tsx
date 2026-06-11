import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function NTEP() {
  return (
    <div className="container py-8">
      <Card>
        <CardHeader>
          <CardTitle>National Tuberculosis Elimination Program (NTEP)</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            <b>Description:</b> Free TB diagnosis, treatment, and follow-up for all
            patients.
          </p>
          <p>
            <b>Eligibility:</b> All TB patients in India.
          </p>
          <p>
            <b>Benefits:</b>
          </p>
          <ul className="mt-2 list-disc pl-6">
            <li>Free diagnosis and medicines</li>
            <li>Directly Observed Treatment (DOTS)</li>
            <li>Support for nutrition and recovery</li>
            <li>Regular follow-up and counseling</li>
            <li>Financial support for patients</li>
          </ul>
          <p className="mt-4">
            <b>How to Avail:</b> Visit any government health facility. Free diagnosis
            and medicines provided. Regular follow-up and support.
          </p>
          <p className="mt-2">
            <b>Where to Apply:</b>{" "}
            <a
              href="https://tbcindia.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              NTEP Official Portal
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}