import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function RBSK() {
  return (
    <div className="container py-8">
      <Card>
        <CardHeader>
          <CardTitle>Rashtriya Bal Swasthya Karyakram (RBSK)</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            <b>Description:</b> Free child health screening and treatment for
            children 0-18 years for 4Ds: Defects, Diseases, Deficiencies,
            Developmental delays.
          </p>
          <p>
            <b>Eligibility:</b> All children 0-18 years in government and
            government-aided schools.
          </p>
          <p>
            <b>Benefits:</b>
          </p>
          <ul className="mt-2 list-disc pl-6">
            <li>Free screening and treatment</li>
            <li>Specialist referral and follow-up</li>
            <li>Focus on early intervention</li>
            <li>District Early Intervention Centers</li>
            <li>Support for children with special needs</li>
          </ul>
          <p className="mt-4">
            <b>How to Avail:</b> Screening at schools and Anganwadi centers.
            Referral to district early intervention centers for treatment.
          </p>
          <p className="mt-2">
            <b>Where to Apply:</b>{" "}
            <a
              href="https://nhm.gov.in/index1.php?lang=1&level=2&sublinkid=1047&lid=438"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              RBSK Information Portal
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}