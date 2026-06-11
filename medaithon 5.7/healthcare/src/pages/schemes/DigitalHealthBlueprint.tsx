import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function DigitalHealthBlueprint() {
  return (
    <div className="container py-12">
      <Card>
        <CardHeader>
          <CardTitle>National Digital Health Blueprint Scheme</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            <p>
              The National Digital Health Blueprint (NDHB) provides a strategic framework for building a robust digital health infrastructure in India. It focuses on interoperability, security, accessibility, and citizen-centric digital health services.
            </p>
            <ul className="list-disc ml-6 mt-4">
              <li>Guidelines for digital health infrastructure and standards</li>
              <li>Emphasis on interoperability, data security, and privacy</li>
              <li>Blueprint for integrating public and private health systems</li>
              <li>Eligibility: Health IT vendors, hospitals, and government agencies</li>
            </ul>
            <p className="mt-4">
              <a href="https://abdm.gov.in/ndhb" target="_blank" rel="noopener noreferrer" className="text-primary underline">Download Blueprint / Apply</a>
            </p>
            <p className="mt-2 text-muted-foreground text-sm">
              For more details, visit the ABDM portal or contact the National Health Authority.
            </p>
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
