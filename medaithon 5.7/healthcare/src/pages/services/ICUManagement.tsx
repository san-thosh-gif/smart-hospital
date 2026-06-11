import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Navbar } from "@/components/Navbar";

// Mock ICU patient data
const icuPatients = [
	{
		name: "Alice Brown",
		bed: "ICU-01",
		vitals: { hr: 98, bp: "120/80", spo2: 97, temp: 37.2 },
		labReports: ["CBC: Normal", "CRP: Elevated", "LFT: Normal"],
		ventilator: { mode: "SIMV", peep: 5, fio2: 40 },
		medications: ["Paracetamol", "Ceftriaxone", "Insulin"],
		autoScore: 7.5,
		trend: [7.2, 7.3, 7.5, 7.4, 7.5],
	},
	{
		name: "John Smith",
		bed: "ICU-02",
		vitals: { hr: 110, bp: "130/85", spo2: 95, temp: 38.1 },
		labReports: ["CBC: Low WBC", "CRP: High", "LFT: Mildly Elevated"],
		ventilator: { mode: "AC", peep: 8, fio2: 60 },
		medications: ["Meropenem", "Heparin"],
		autoScore: 6.2,
		trend: [6.0, 6.1, 6.2, 6.2, 6.2],
	},
];

export default function ICUManagement() {
	return (
		<div className="min-h-screen bg-background">
			<Navbar />
			<div className="bg-gradient-hero text-white py-12">
				<div className="container">
					<h1 className="text-4xl font-bold mb-2">ICU Management</h1>
					<p className="text-xl">
						Real-time ICU bed monitoring, vitals, labs, ventilator, medication, scoring & trends
					</p>
				</div>
			</div>
			<div className="container py-8 space-y-8">
				{icuPatients.map((p, i) => (
					<Card key={i} className="mb-8">
						<CardHeader>
							<CardTitle className="text-2xl">
								{p.name} ({p.bed})
							</CardTitle>
							<CardDescription>
								Auto Score: <b>{p.autoScore}</b> | Trend: {p.trend.join(" → ")}
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="grid md:grid-cols-2 gap-6">
								<div>
									<h4 className="font-semibold mb-2">Real-Time Vitals</h4>
									<ul className="text-sm mb-4">
										<li>
											Heart Rate: <b>{p.vitals.hr} bpm</b>
										</li>
										<li>
											Blood Pressure: <b>{p.vitals.bp}</b>
										</li>
										<li>
											SpO₂: <b>{p.vitals.spo2}%</b>
										</li>
										<li>
											Temperature: <b>{p.vitals.temp}°C</b>
										</li>
									</ul>
									<h4 className="font-semibold mb-2">Ventilator Data</h4>
									<ul className="text-sm mb-4">
										<li>
											Mode: <b>{p.ventilator.mode}</b>
										</li>
										<li>
											PEEP: <b>{p.ventilator.peep} cmH₂O</b>
										</li>
										<li>
											FiO₂: <b>{p.ventilator.fio2}%</b>
										</li>
									</ul>
								</div>
								<div>
									<h4 className="font-semibold mb-2">Lab Reports</h4>
									<ul className="text-sm mb-4">
										{p.labReports.map((r, idx) => (
											<li key={idx}>{r}</li>
										))}
									</ul>
									<h4 className="font-semibold mb-2">Medication Administration</h4>
									<ul className="text-sm mb-4">
										{p.medications.map((m, idx) => (
											<li key={idx}>{m}</li>
										))}
									</ul>
								</div>
							</div>
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	);
}
