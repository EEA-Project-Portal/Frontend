"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../../services/api";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

import { toast } from "sonner";

export default function ResetPassword() {
  const router = useRouter();

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedEmail =
      typeof window !== "undefined"
        ? localStorage.getItem("resetEmail")
        : null;

    if (!storedEmail) {
      router.push("/forgot-password");
    } else {
      setEmail(storedEmail);
    }
  }, [router]);

  const resetPassword = async () => {
    if (!otp || !newPassword) {
      toast.error("Please fill all fields");
      return;
    }

    if (newPassword.length < 8) {
      toast.error(
        "Password must contain at least 8 characters"
      );
      return;
    }

    try {
      setLoading(true);

      await api.post(
        "/auth/forgot-password/verify-otp",
        {
          email,
          otp,
          newPassword,
        }
      );

      localStorage.removeItem("resetEmail");

      toast.success("Password reset successful");
      router.push("/login");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Invalid or expired OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!email) return null;

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-3xl text-center">
            Reset Password
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            OTP sent to{" "}
            <span className="font-medium">
              {email}
            </span>
          </p>

          <div className="space-y-2">
            <Label htmlFor="otp">OTP</Label>
            <Input
              id="otp"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">
              New Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="New password"
              value={newPassword}
              onChange={(e) =>
                setNewPassword(e.target.value)
              }
            />
          </div>
        </CardContent>

        <CardFooter>
          <Button
            className="w-full"
            onClick={resetPassword}
            disabled={loading}
          >
            {loading
              ? "Resetting..."
              : "Reset Password"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
