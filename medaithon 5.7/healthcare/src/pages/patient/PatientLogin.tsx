import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Activity } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { logFormSubmission } from "@/lib/api";

export default function PatientLogin() {
  const [uhid, setUhid] = useState("");
  const [password, setPassword] = useState("");
  const [showForgot, setShowForgot] = useState<"uhid" | "password" | null>(null);
  const [contact, setContact] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [uhidResult, setUhidResult] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isProcessingForgot, setIsProcessingForgot] = useState(false);
  const navigate = useNavigate();

  const resetForgotFlow = () => {
    setShowForgot(null);
    setOtpSent(false);
    setOtpVerified(false);
    setContact("");
    setOtp("");
    setNewPassword("");
    setUhidResult(null);
    setIsProcessingForgot(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const canLogin = Boolean(uhid && password);
    setIsLoggingIn(true);
    try {
      await logFormSubmission("patient-login", {
        uhid,
        attemptResult: canLogin ? "success" : "missing-fields",
      });
      if (canLogin) {
        localStorage.setItem("patient_uhid", uhid);
        toast.success("Login successful!");
        navigate("/patient/dashboard");
      } else {
        toast.error("Please enter UHID and password");
      }
    } catch (error) {
      console.error("Failed to store patient login attempt:", error);
      toast.error("Unable to log in right now. Please try again.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleForgotFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!showForgot) {
      toast.error("Please choose what you forgot.");
      return;
    }

    const requestType = showForgot;
    setIsProcessingForgot(true);

    try {
      if (!otpSent) {
        if (!contact) {
          toast.error("Please enter your registered mobile number or email.");
          setIsProcessingForgot(false);
          return;
        }
        await logFormSubmission("patient-forgot", {
          stage: "contact",
          requestType,
          contact,
        });
        setOtpSent(true);
        toast.success("OTP sent to " + contact);
      } else if (!otpVerified) {
        await logFormSubmission("patient-forgot", {
          stage: "otp",
          requestType,
          contact,
          otpAttempt: otp,
        });
        if (otp === "123456") {
          setOtpVerified(true);
          toast.success("OTP verified");
        } else {
          toast.error("Invalid OTP");
        }
      } else if (requestType === "password") {
        await logFormSubmission("patient-forgot", {
          stage: "reset",
          requestType,
          contact,
          newPasswordLength: newPassword.length,
        });
        toast.success("Password reset successful");
        resetForgotFlow();
      } else {
        await logFormSubmission("patient-forgot", {
          stage: "uhid-retrieval",
          requestType,
          contact,
        });
        setUhidResult("UHID001");
      }
    } catch (error) {
      console.error("Failed to store patient forgot request:", error);
      toast.error("Unable to process your request. Please try again.");
    } finally {
      setIsProcessingForgot(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Activity className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="text-2xl">Patient Portal</CardTitle>
          <CardDescription>Login with your UHID to access your records</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="uhid">UHID (Unique Health ID)</Label>
              <Input
                id="uhid"
                placeholder="e.g., UHID001"
                value={uhid}
                onChange={(e) => setUhid(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full" variant="hero" disabled={isLoggingIn}>
              {isLoggingIn ? "Logging in..." : "Login"}
            </Button>
          </form>
          <div className="mt-4 flex flex-col items-center gap-2">
            <div className="flex gap-4">
              <button
                type="button"
                className="text-primary underline text-sm hover:text-primary/80"
                onClick={() => setShowForgot("uhid")}
              >
                Forgot UHID?
              </button>
              <button
                type="button"
                className="text-primary underline text-sm hover:text-primary/80"
                onClick={() => setShowForgot("password")}
              >
                Forgot Password?
              </button>
            </div>
            <div className="text-center text-xs text-muted-foreground mt-2">
              <p>Demo UHID: UHID001, UHID002, UHID003</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Forgot UHID/Password Dialog */}
      <Dialog open={!!showForgot} onOpenChange={(open) => {
        if (!open) {
          resetForgotFlow();
        }
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {showForgot === "uhid" ? "Forgot UHID" : "Forgot Password"}
            </DialogTitle>
            <DialogDescription>
              Enter your registered mobile number or email to receive an OTP.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleForgotFormSubmit} className="space-y-4">
            {!otpSent ? (
              <Input
                placeholder="Mobile number or Email"
                value={contact}
                onChange={e => setContact(e.target.value)}
                required
              />
            ) : !otpVerified ? (
              <Input
                placeholder="Enter OTP (try 123456)"
                value={otp}
                onChange={e => setOtp(e.target.value)}
                required
              />
            ) : showForgot === "password" ? (
              <Input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                required
              />
            ) : (
              <div className="text-center text-lg font-semibold py-4">
                {uhidResult ? (
                  <>
                    Your UHID: <span className="text-primary">{uhidResult}</span>
                  </>
                ) : (
                  <Button type="submit" className="w-full" disabled={isProcessingForgot}>
                    {isProcessingForgot ? "Processing..." : "Show UHID"}
                  </Button>
                )}
              </div>
            )}
            <DialogFooter>
              {(showForgot === "password" && otpVerified) ? (
                <Button type="submit" className="w-full" disabled={isProcessingForgot}>
                  {isProcessingForgot ? "Processing..." : "Reset Password"}
                </Button>
              ) : null}
              <DialogClose asChild>
                <Button type="button" variant="outline" className="w-full mt-2" onClick={resetForgotFlow}>
                  Cancel
                </Button>
              </DialogClose>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
