import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { toast } from "../../components/ui/sonner";
import { logFormSubmission } from "@/lib/api";

const initialForm = {
  nurseId: "",
  password: "",
  forgotType: "",
  forgotValue: "",
  showForgot: false,
};

export default function NurseLogin() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotType, setForgotType] = useState("");
  const [forgotValue, setForgotValue] = useState("");
  const [forgotSubmitting, setForgotSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const canLogin = Boolean(form.nurseId && form.password);
    setSubmitting(true);
    try {
      await logFormSubmission("nurse-login", {
        nurseId: form.nurseId,
        attemptResult: canLogin ? "success" : "missing-fields",
      });
      if (canLogin) {
        localStorage.setItem("nurse_id", form.nurseId);
        window.location.href = "/nurse/dashboard";
      } else {
        toast.error("Please enter Nurse ID and Password");
      }
    } catch (error) {
      console.error("Failed to store nurse login attempt:", error);
      toast.error("Unable to process login right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgot = (type: string) => {
    setForgotType(type);
    setShowForgot(true);
    setForgotValue("");
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotValue) {
      toast.error("Please enter your registered email or phone number");
      return;
    }
    setForgotSubmitting(true);
    try {
      await logFormSubmission(`nurse-forgot-${forgotType || "request"}`, {
        input: forgotValue,
        requestType: forgotType || "unknown",
      });
      setShowForgot(false);
      toast.success(
        forgotType === "id"
          ? "Nurse ID sent to your registered email/phone."
          : "Password reset instructions sent to your registered email/phone."
      );
      setForgotValue("");
      setForgotType("");
    } catch (error) {
      console.error("Failed to store nurse forgot request:", error);
      toast.error("Unable to process your request. Please try again.");
    } finally {
      setForgotSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 py-12">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Nursing Portal Login</CardTitle>
        </CardHeader>
        <CardContent>
          {!showForgot ? (
            <form className="space-y-6" onSubmit={handleLogin}>
              <div>
                <label className="block mb-1 font-medium">Nurse ID</label>
                <Input name="nurseId" value={form.nurseId} onChange={handleChange} required />
              </div>
              <div>
                <label className="block mb-1 font-medium">Password</label>
                <Input type="password" name="password" value={form.password} onChange={handleChange} required />
              </div>
              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? "Logging in..." : "Login"}
              </Button>
              <div className="flex justify-between mt-2 text-sm">
                <button type="button" className="text-primary hover:underline" onClick={() => handleForgot("id")}>Forgot Nurse ID?</button>
                <button type="button" className="text-primary hover:underline" onClick={() => handleForgot("password")}>Forgot Password?</button>
              </div>
            </form>
          ) : (
            <form className="space-y-4" onSubmit={handleForgotSubmit}>
              <div>
                <label className="block mb-1 font-medium">
                  {forgotType === "id" ? "Registered Email or Phone" : "Nurse ID"}
                </label>
                <Input
                  name="forgotValue"
                  value={forgotValue}
                  onChange={e => setForgotValue(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={forgotSubmitting}>
                {forgotSubmitting
                  ? "Processing..."
                  : forgotType === "id" ? "Send Nurse ID" : "Send Reset Link"}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => {
                  setShowForgot(false);
                  setForgotValue("");
                  setForgotType("");
                  setForgotSubmitting(false);
                }}
              >
                Back to Login
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
