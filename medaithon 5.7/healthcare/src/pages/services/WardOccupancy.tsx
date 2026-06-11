import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import { Navbar } from "@/components/Navbar";
import { logFormSubmission } from "@/lib/api";

// Mock data for demonstration
const wards = [
	{
		name: "General Ward",
		totalBeds: 20,
		reservedPatients: 8,
		bedsOccupied: 10,
		bedsUnoccupied: 10,
		patients: [
			{
				name: "John Doe",
				disease: "Pneumonia",
				nurse: { name: "Nurse Mary", contact: "9876543210" },
			},
			{
				name: "Jane Smith",
				disease: "Fracture",
				nurse: { name: "Nurse Alex", contact: "9876543211" },
			},
		],
	},
	{
		name: "ICU",
		totalBeds: 10,
		reservedPatients: 5,
		bedsOccupied: 7,
		bedsUnoccupied: 3,
		patients: [
			{
				name: "Alice Brown",
				disease: "Cardiac Arrest",
				nurse: { name: "Nurse Rita", contact: "9876543212" },
			},
		],
	},
];

const visitorInitialState = {
	name: "",
	patient: "",
	ward: "",
	department: "",
	inTime: "",
	outTime: "",
};

export default function WardOccupancy() {
	const [visitorForm, setVisitorForm] = useState(visitorInitialState);
	const [isSavingVisitor, setIsSavingVisitor] = useState(false);
	const [visitorFeedback, setVisitorFeedback] = useState<null | { type: "success" | "error"; text: string }>(null);

	const handleVisitorSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setIsSavingVisitor(true);
		setVisitorFeedback(null);
		try {
			await logFormSubmission("ward-visitor-entry", visitorForm);
			setVisitorFeedback({ type: "success", text: "Visitor entry saved successfully." });
			setVisitorForm(visitorInitialState);
		} catch (error) {
			console.error("Failed to store visitor entry:", error);
			setVisitorFeedback({ type: "error", text: "Unable to store visitor entry. Please try again." });
		} finally {
			setIsSavingVisitor(false);
		}
	};

	return (
		<div className="min-h-screen bg-background">
			<Navbar />
			<div className="bg-gradient-hero text-white py-12">
				<div className="container">
					<h1 className="text-4xl font-bold mb-2">
						Ward Occupancy & Patient Details
					</h1>
					<p className="text-xl">
						Live overview of all wards, beds, and patient assignments
					</p>
				</div>
			</div>
			<div className="container py-8 space-y-8">
				{/* Visitor Details Section */}
				<Card className="mb-8">
					<CardHeader>
						<CardTitle className="text-2xl">Visitor Details</CardTitle>
						<CardDescription>
							Enter visitor information for ward access
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form className="space-y-4" onSubmit={handleVisitorSubmit}>
							<div>
								<label className="block mb-1 font-medium">Name</label>
								<input
									type="text"
									className="rounded-xl w-full border px-3 py-2"
									placeholder="Visitor Name"
									value={visitorForm.name}
									onChange={(e) => setVisitorForm((prev) => ({ ...prev, name: e.target.value }))}
									required
								/>
							</div>
							<div>
								<label className="block mb-1 font-medium">
									Patient to Visit
								</label>
								<input
									type="text"
									className="rounded-xl w-full border px-3 py-2"
									placeholder="Patient Name or ID"
									value={visitorForm.patient}
									onChange={(e) => setVisitorForm((prev) => ({ ...prev, patient: e.target.value }))}
									required
								/>
							</div>
							<div>
								<label className="block mb-1 font-medium">Ward Number</label>
								<input
									type="text"
									className="rounded-xl w-full border px-3 py-2"
									placeholder="Ward Number"
									value={visitorForm.ward}
									onChange={(e) => setVisitorForm((prev) => ({ ...prev, ward: e.target.value }))}
									required
								/>
							</div>
							<div>
								<label className="block mb-1 font-medium">
									Department Name
								</label>
								<input
									type="text"
									className="rounded-xl w-full border px-3 py-2"
									placeholder="Department Name"
									value={visitorForm.department}
									onChange={(e) => setVisitorForm((prev) => ({ ...prev, department: e.target.value }))}
									required
								/>
							</div>
							<div>
								<label className="block mb-1 font-medium">In Time</label>
								<input
									type="time"
									className="rounded-xl w-full border px-3 py-2"
									value={visitorForm.inTime}
									onChange={(e) => setVisitorForm((prev) => ({ ...prev, inTime: e.target.value }))}
									required
								/>
							</div>
							<div>
								<label className="block mb-1 font-medium">Out Time</label>
								<input
									type="time"
									className="rounded-xl w-full border px-3 py-2"
									value={visitorForm.outTime}
									onChange={(e) => setVisitorForm((prev) => ({ ...prev, outTime: e.target.value }))}
									required
								/>
							</div>
							{visitorFeedback && (
								<p className={visitorFeedback.type === "success" ? "text-sm text-green-600" : "text-sm text-destructive"}>
									{visitorFeedback.text}
								</p>
							)}
							<button
								type="submit"
								className="w-full bg-primary text-white py-2 rounded-xl font-semibold hover:bg-secondary transition-colors disabled:opacity-70"
								disabled={isSavingVisitor}
							>
								{isSavingVisitor ? "Saving..." : "Save"}
							</button>
						</form>
					</CardContent>
				</Card>
				{/* Existing ward cards */}
				{wards.map((ward, i) => (
					<Card key={i} className="mb-8">
						<CardHeader>
							<CardTitle className="text-2xl">{ward.name}</CardTitle>
							<CardDescription>
								Reserved Patients:{" "}
								<b>{ward.reservedPatients}</b> | Total Beds:{" "}
								<b>{ward.totalBeds}</b> | Occupied: <b>{ward.bedsOccupied}</b>{" "}
								| Unoccupied: <b>{ward.bedsUnoccupied}</b>
							</CardDescription>
						</CardHeader>
						<CardContent>
							<Table className="w-full">
								<thead>
									<tr>
										<th>Patient Name</th>
										<th>Disease</th>
										<th>Nurse Attendant</th>
										<th>Contact</th>
									</tr>
								</thead>
								<tbody>
									{ward.patients.map((p, idx) => (
										<tr key={idx}>
											<td>{p.name}</td>
											<td>{p.disease}</td>
											<td>{p.nurse.name}</td>
											<td>{p.nurse.contact}</td>
										</tr>
									))}
								</tbody>
							</Table>
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	);
}
