import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function NOTTO() {
  return (
    <div className="container py-12">
      <Card>
        <CardHeader>
          <CardTitle>National Organ and Tissue Transplant Organisation Scheme</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            <p>
              The National Organ and Tissue Transplant Organisation (NOTTO) scheme coordinates organ and tissue donation and transplantation across India. It ensures ethical practices, transparent allocation, and provides support for donors and recipients.
            </p>
            <ul className="list-disc ml-6 mt-4">
              <li>Centralized registry for organ and tissue donation and transplantation</li>
              <li>Transparent, ethical, and timely allocation process</li>
              <li>Awareness campaigns and support for donors and recipients</li>
              <li>Eligibility: All Indian citizens, hospitals, and transplant centers</li>
            </ul>
            <p className="mt-4">
              <a href="https://notto.mohfw.gov.in/registration.htm" target="_blank" rel="noopener noreferrer" className="text-primary underline">Register as Donor / Apply</a>
            </p>
            <p className="mt-2 text-muted-foreground text-sm">
              For more details, visit the NOTTO portal or contact your nearest transplant center.
            </p>
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
