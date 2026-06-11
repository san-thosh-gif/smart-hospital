import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { toast } from "../../components/ui/sonner";
import { logFormSubmission } from "@/lib/api";

export default function MortuaryLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const [forgotType, setForgotType] = useState("");
  const [forgotValue, setForgotValue] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const isValid = username === "abcd" && password === "1234";
    try {
      await logFormSubmission("mortuary-login", {
        username,
        attemptResult: isValid ? "success" : "failure",
      });
      if (isValid) {
        localStorage.setItem("mortuary_user", username);
        window.location.href = "/services/mortuary-dashboard";
      } else {
        toast.error("Invalid credentials. Only hospital management can access.");
      }
    } catch (error) {
      console.error("Failed to store mortuary login attempt:", error);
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
    try {
      await logFormSubmission(`mortuary-forgot-${forgotType || "request"}`, {
        input: forgotValue,
        requestType: forgotType || "unknown",
      });
      setShowForgot(false);
      toast.success(
        forgotType === "username"
          ? "Username sent to your registered email/phone."
          : "Password reset instructions sent to your registered email/phone."
      );
    } catch (error) {
      console.error("Failed to store mortuary forgot request:", error);
      toast.error("Unable to process your request. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 py-12">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Mortuary Record Management Login</CardTitle>
        </CardHeader>
        <CardContent>
          {!showForgot ? (
            <form className="space-y-6" onSubmit={handleLogin}>
              <div>
                <label className="block mb-1 font-medium">Username</label>
                <Input name="username" value={username} onChange={e => setUsername(e.target.value)} required />
              </div>
              <div>
                <label className="block mb-1 font-medium">Password</label>
                <Input type="password" name="password" value={password} onChange={e => setPassword(e.target.value)} required />
              </div>
              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? "Logging in..." : "Login"}
              </Button>
              <div className="flex justify-between mt-2 text-sm">
                <button type="button" className="text-primary hover:underline" onClick={() => handleForgot("username")}>Forgot Username?</button>
                <button type="button" className="text-primary hover:underline" onClick={() => handleForgot("password")}>Forgot Password?</button>
              </div>
            </form>
          ) : (
            <form className="space-y-4" onSubmit={handleForgotSubmit}>
              <div>
                <label className="block mb-1 font-medium">
                  {forgotType === "username" ? "Registered Email or Phone" : "Username"}
                </label>
                <Input
                  name="forgotValue"
                  value={forgotValue}
                  onChange={e => setForgotValue(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                {forgotType === "username" ? "Send Username" : "Send Reset Link"}
              </Button>
              <Button type="button" variant="outline" className="w-full" onClick={() => setShowForgot(false)}>
                Back to Login
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
