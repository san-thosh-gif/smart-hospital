import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function JSSK() {
  return (
    <div className="container py-8">
      <Card>
        <CardHeader>
          <CardTitle>Janani Shishu Suraksha Karyakram (JSSK)</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            <b>Description:</b> Free care for pregnant women and sick newborns in
            government health institutions.
          </p>
          <p>
            <b>Eligibility:</b> All pregnant women and sick newborns up to 30 days
            after birth.
          </p>
          <p>
            <b>Benefits:</b>
          </p>
          <ul className="mt-2 list-disc pl-6">
            <li>Free drugs, diagnostics, blood, diet, and transport</li>
            <li>No out-of-pocket expenses</li>
            <li>Available at all government health facilities</li>
            <li>Free C-section and other procedures</li>
            <li>Free referral transport</li>
          </ul>
          <p className="mt-4">
            <b>How to Avail:</b> Visit any government hospital. Services are
            provided free without any paperwork.
          </p>
          <p className="mt-2">
            <b>Where to Apply:</b>{" "}
            <a
              href="https://nhm.gov.in/index1.php?lang=1&level=2&sublinkid=1047&lid=438"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              JSSK Information Portal
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}