import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
export default function CMCHI() {
  return (
    <div className="container py-8">
      <Card>
        <CardHeader>
          <CardTitle>Chief Minister's Comprehensive Health Insurance Scheme</CardTitle>
        </CardHeader>
        <CardContent>
          <p><b>Description:</b> Free medical treatment for eligible residents of Tamil Nadu, covering major surgeries and procedures.</p>
          <p><b>Eligibility:</b> Families with annual income below ₹1,20,000, migrant workers, and orphans.</p>
          <p><b>Benefits:</b></p>
          <ul className="mt-2 list-disc pl-6">
            <li>Coverage up to ₹5 lakh per family per year</li>
            <li>Over 1,000 procedures covered</li>
            <li>Network of government and private hospitals</li>
            <li>Cashless hospitalization</li>
            <li>Pre- and post-hospitalization expenses</li>
          </ul>
          <p className="mt-4"><b>How to Avail:</b> Apply at government hospitals or online portal with income certificate and ration card. Get treatment at empanelled hospitals.</p>
          <p className="mt-2"><b>Where to Apply:</b> <a href="https://www.cmchistn.com/" target="_blank" rel="noopener noreferrer" className="text-primary underline">CMCHI Official Portal</a></p>
        </CardContent>
      </Card>
    </div>
  );
}