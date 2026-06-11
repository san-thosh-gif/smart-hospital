import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function DigitalHealthIncentive() {
  return (
    <div className="container py-12">
      <Card>
        <CardHeader>
          <CardTitle>Digital Health Incentive Scheme</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            <p>
              The Digital Health Incentive Scheme is a government initiative to accelerate the adoption of digital health solutions in India. It provides financial and technical support to hospitals, clinics, and healthcare providers for implementing digital health technologies.
            </p>
            <ul className="list-disc ml-6 mt-4">
              <li>Financial incentives for adopting digital health records, telemedicine, and e-prescriptions</li>
              <li>Support for integration with Ayushman Bharat Digital Mission (ABDM)</li>
              <li>Training and capacity building for healthcare staff</li>
              <li>Improved patient data security, privacy, and interoperability</li>
              <li>Eligibility: Hospitals, clinics, and diagnostic centers registered under ABDM</li>
            </ul>
            <p className="mt-4">
              <a href="https://abdm.gov.in/digital-health-incentive-scheme" target="_blank" rel="noopener noreferrer" className="text-primary underline">Apply for Incentive</a>
            </p>
            <p className="mt-2 text-muted-foreground text-sm">
              For more details, visit the official ABDM portal or contact your state health department.
            </p>
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
