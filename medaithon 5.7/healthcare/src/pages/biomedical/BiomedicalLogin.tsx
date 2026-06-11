import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { toast } from "../../components/ui/sonner";
import { logFormSubmission } from "@/lib/api";

const initialForm = {
  username: "",
  password: "",
};

export default function BiomedicalLogin() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = form.username === "abcd" && form.password === "1234";
    setSubmitting(true);
    try {
      await logFormSubmission("biomedical-login", {
        username: form.username,
        attemptResult: isValid ? "success" : "failure",
      });
      if (isValid) {
        localStorage.setItem("biomed_user", form.username);
        window.location.href = "/biomedical-dashboard";
      } else {
        toast.error("Invalid credentials. Only authorised users can access.");
      }
    } catch (error) {
      console.error("Failed to store biomedical login attempt:", error);
      toast.error("Unable to process login right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 py-12">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Biomedical Equipment Management Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label className="block mb-1 font-medium">Username</label>
              <Input name="username" value={form.username} onChange={handleChange} required />
            </div>
            <div>
              <label className="block mb-1 font-medium">Password</label>
              <Input type="password" name="password" value={form.password} onChange={handleChange} required />
            </div>
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? "Logging in..." : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
