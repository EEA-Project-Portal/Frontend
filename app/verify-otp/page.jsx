"use client";

import { useState, useEffect } from "react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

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

export default function VerifyOtp() {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [pendingUser, setPendingUser] = useState(null);
  const [checked, setChecked] = useState(false);

  const { login } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem("pendingUser");

    if (!stored) {
      toast.error("Session expired. Please register again.");
      router.push("/login");
    } else {
      setPendingUser(JSON.parse(stored));
    }

    setChecked(true);
  }, []);

  const verify = async () => {
    if (!otp) {
      toast.error("Please enter the OTP");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/auth/verify-otp", {
        ...pendingUser,
        otp,
      });

      localStorage.removeItem("pendingUser");
      login(res.data.token);

      toast.success("Account verified successfully");
      router.push("/home");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Invalid or expired OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!checked) return null;

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-3xl text-center">
            Verify OTP
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="otp">One-Time Password</Label>
            <Input
              id="otp"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-4">
          <Button
            className="w-full"
            onClick={verify}
            disabled={loading}
          >
            {loading ? "Verifying..." : "Verify"}
          </Button>

          <Link
            href="/login"
            className="text-sm text-muted-foreground hover:underline"
          >
            Back to Login
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
