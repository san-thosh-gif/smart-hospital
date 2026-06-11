import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AyushmanBharat() {
  return (
    <div className="container py-8">
      <Card>
        <CardHeader>
          <CardTitle>Ayushman Bharat</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            <b>Description:</b> Ayushman Bharat provides free health coverage up
            to ₹5 lakh per family per year for secondary and tertiary care
            hospitalization to low-income families.
          </p>
          <p>
            <b>Eligibility:</b> Families listed in the SECC database, rural and
            urban poor.
          </p>
          <p>
            <b>Benefits:</b>
          </p>
          <ul className="mt-2 list-disc pl-6">
            <li>Coverage for 10 crore families</li>
            <li>Cashless and paperless access</li>
            <li>Wide network of hospitals</li>
            <li>Pre- and post-hospitalization expenses</li>
            <li>All pre-existing conditions covered from day one</li>
          </ul>
          <p className="mt-4">
            <b>How to Avail:</b> Visit an empanelled hospital with Aadhaar and
            ration card. Hospital will verify eligibility and provide treatment
            cashless.
          </p>
          <p className="mt-2">
            <b>Where to Apply:</b>{" "}
            <a
              href="https://pmjay.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              Ayushman Bharat Official Portal
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}