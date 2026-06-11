import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function NurseTasks() {
  const tasks = [
    { patient: "UHID001", task: "Vital signs monitoring", time: "10:00 AM" },
    { patient: "UHID002", task: "Medication administration", time: "11:30 AM" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container"><h1 className="text-3xl font-bold">Task Assignments</h1></div>
      </div>
      <div className="container py-8 space-y-4">
        {tasks.map((task, i) => (
          <Card key={i}>
            <CardHeader><CardTitle>{task.patient} - {task.task}</CardTitle></CardHeader>
            <CardContent><p>Scheduled: {task.time}</p></CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
