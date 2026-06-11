import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { toast } from "../../components/ui/sonner";
import { logFormSubmission } from "@/lib/api";

const initialCadavers = [
  {
    id: 1,
    age: 45,
    sex: "Male",
    marks: "Scar on left arm",
    deathDeclaration: "2025-10-10 14:30",
    authorized: true,
    released: false,
  },
  {
    id: 2,
    age: 60,
    sex: "Female",
    marks: "Tattoo on right wrist",
    deathDeclaration: "2025-10-11 09:00",
    authorized: false,
    released: false,
  },
  {
    id: 3,
    age: 38,
    sex: "Male",
    marks: "Mole on neck",
    deathDeclaration: "2025-10-12 18:45",
    authorized: true,
    released: false,
  },
  {
    id: 4,
    age: 52,
    sex: "Female",
    marks: "Birthmark on left cheek",
    deathDeclaration: "2025-10-13 07:20",
    authorized: true,
    released: false,
  },
];

const maxSlots = 10;

export default function MortuaryDashboard() {
  const [user, setUser] = useState("");
  const [cadavers, setCadavers] = useState(initialCadavers);
  const [newCadaver, setNewCadaver] = useState({ age: "", sex: "", marks: "", deathDeclaration: "", authorized: false });

  useEffect(() => {
    const u = localStorage.getItem("mortuary_user");
    if (!u) {
      toast.error("Please login as hospital management.");
      window.location.href = "/services/mortuary-login";
    } else {
      setUser(u);
    }
  }, []);

  const handleAuthorize = (id: number) => {
    setCadavers(cadavers.map(c => c.id === id ? { ...c, authorized: true } : c));
    toast.success("Cadaver authorized.");
  };

  const handleRelease = (id: number) => {
    setCadavers(cadavers.map(c => c.id === id ? { ...c, released: true } : c));
    toast.success("Release request submitted.");
  };

  const handleAddCadaver = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCadaver.age || !newCadaver.sex || !newCadaver.marks || !newCadaver.deathDeclaration) {
      toast.error("Please fill all fields.");
      return;
    }

    const entry = {
      age: Number(newCadaver.age),
      sex: newCadaver.sex,
      marks: newCadaver.marks,
      deathDeclaration: newCadaver.deathDeclaration,
      authorized: false,
      released: false,
    };

    try {
      await logFormSubmission("mortuary-cadaver-entry", entry);
      setCadavers([
        ...cadavers,
        {
          id: cadavers.length + 1,
          ...entry,
        },
      ]);
      setNewCadaver({ age: "", sex: "", marks: "", deathDeclaration: "", authorized: false });
      toast.success("Cadaver details added.");
    } catch (error) {
      console.error("Failed to store cadaver entry:", error);
      toast.error("Unable to store cadaver details. Please try again.");
    }
  };

  const slotsAvailable = maxSlots - cadavers.length;

  return (
    <div className="max-w-3xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Mortuary Record Management Dashboard</CardTitle>
          <div className="text-muted-foreground mt-2">Welcome, <span className="font-bold">{user}</span></div>
        </CardHeader>
        <CardContent>
          <div className="mb-6 flex gap-8">
            <div className="bg-primary/10 rounded-lg p-4 text-center flex-1">
              <div className="text-3xl font-bold text-primary">{slotsAvailable}</div>
              <div className="text-muted-foreground">Slots Available</div>
            </div>
            <div className="bg-secondary/10 rounded-lg p-4 text-center flex-1">
              <div className="text-3xl font-bold text-secondary">{cadavers.length}</div>
              <div className="text-muted-foreground">Cadavers Stored</div>
            </div>
          </div>
          <h3 className="font-semibold text-lg mb-2">Cadaver Details</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm border rounded-lg">
              <thead>
                <tr className="bg-muted">
                  <th className="p-2">ID</th>
                  <th className="p-2">Age</th>
                  <th className="p-2">Sex</th>
                  <th className="p-2">Identification Marks</th>
                  <th className="p-2">Death Declaration</th>
                  <th className="p-2">Authorization</th>
                  <th className="p-2">Release</th>
                </tr>
              </thead>
              <tbody>
                {cadavers.map((c, i) => (
                  <tr key={c.id} className="even:bg-muted/20">
                    <td className="p-2 font-medium">{c.id}</td>
                    <td className="p-2">{c.age}</td>
                    <td className="p-2">{c.sex}</td>
                    <td className="p-2">{c.marks}</td>
                    <td className="p-2">{c.deathDeclaration}</td>
                    <td className="p-2">
                      {c.authorized ? (
                        <span className="text-green-600 font-bold">Authorized</span>
                      ) : (
                        <Button size="sm" onClick={() => handleAuthorize(c.id)} variant="success">Authorize</Button>
                      )}
                    </td>
                    <td className="p-2">
                      {c.released ? (
                        <span className="text-blue-600 font-bold">Released</span>
                      ) : (
                        <Button size="sm" onClick={() => handleRelease(c.id)} variant="outline">Release Request</Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="font-semibold text-lg mb-2 mt-8">Add Cadaver Details</h3>
          <form className="grid md:grid-cols-5 gap-4 mb-4" onSubmit={handleAddCadaver}>
            <Input
              className="border rounded px-2 py-1"
              placeholder="Age"
              type="number"
              min="0"
              value={newCadaver.age}
              onChange={e => setNewCadaver({ ...newCadaver, age: e.target.value })}
              required
            />
            <select
              className="border rounded px-2 py-1"
              value={newCadaver.sex}
              onChange={e => setNewCadaver({ ...newCadaver, sex: e.target.value })}
              required
            >
              <option value="">Sex</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            <Input
              className="border rounded px-2 py-1"
              placeholder="Identification Marks"
              value={newCadaver.marks}
              onChange={e => setNewCadaver({ ...newCadaver, marks: e.target.value })}
              required
            />
            <Input
              className="border rounded px-2 py-1"
              placeholder="Death Declaration"
              type="datetime-local"
              value={newCadaver.deathDeclaration}
              onChange={e => setNewCadaver({ ...newCadaver, deathDeclaration: e.target.value })}
              required
            />
            <Button type="submit" className="col-span-5 md:col-span-1">Add</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
