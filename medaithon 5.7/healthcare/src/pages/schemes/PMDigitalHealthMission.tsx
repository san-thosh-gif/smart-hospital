import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function PMDigitalHealthMission() {
  return (
    <div className="container py-12">
      <Card>
        <CardHeader>
          <CardTitle>Pradhan Mantri Digital Health Mission Scheme</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            <p>
              The Pradhan Mantri Digital Health Mission (PM-DHM) is a flagship program to create a unified digital health infrastructure for India. It enables every citizen to have a unique Health ID, access electronic health records, and avail digital healthcare services nationwide.
            </p>
            <ul className="list-disc ml-6 mt-4">
              <li>Universal Health ID for every citizen, linked to Aadhaar or mobile</li>
              <li>Access to electronic health records from any hospital or clinic</li>
              <li>Integration with hospitals, clinics, labs, and pharmacies</li>
              <li>Secure and private sharing of health data with consent</li>
              <li>Eligibility: All Indian citizens</li>
            </ul>
            <p className="mt-4">
              <a href="https://healthid.ndhm.gov.in/register" target="_blank" rel="noopener noreferrer" className="text-primary underline">Apply for Health ID</a>
            </p>
            <p className="mt-2 text-muted-foreground text-sm">
              For more details, visit the official ABDM portal or contact your nearest health facility.
            </p>
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
