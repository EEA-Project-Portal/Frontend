"use client";

import { useState } from "react";
import api from "../../../services/api";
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

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

import { toast } from "sonner";

const departments = [
  { value: "Aerospace Engineering", label: "Aerospace Engineering (AE)" },
  { value: "Biological Sciences and Bioengineering", label: "Biological Sciences and Bioengineering (BSBE)" },
  { value: "Civil Engineering", label: "Civil Engineering (CE)" },
  { value: "Chemical Engineering", label: "Chemical Engineering (CHE)" },
  { value: "Chemistry", label: "Chemistry (CHM)" },
  { value: "Computer Science and Engineering", label: "Computer Science and Engineering (CSE)" },
  { value: "Economic Sciences", label: "Economic Sciences (ECO)" },
  { value: "Electrical Engineering", label: "Electrical Engineering (EE)" },
  { value: "Earth Sciences", label: "Earth Sciences (ES)" },
  { value: "Mathematics and Statistics", label: "Mathematics and Statistics (MTH)" },
  { value: "Mechanical Engineering", label: "Mechanical Engineering (ME)" },
  { value: "Materials Science and Engineering", label: "Materials Science and Engineering (MSE)" },
  { value: "Physics", label: "Physics (PHY)" },
  { value: "Statistics and Data Science", label: "Statistics and Data Science (SDS)" },
];

export default function Register() {
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const register = async () => {
    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.rollNo ||
      !form.department ||
      !form.cpi
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    if (form.password.length < 8) {
      toast.error(
        "Password must contain at least 8 characters"
      );
      return;
    }

    try {
      setLoading(true);

      localStorage.setItem(
        "pendingUser",
        JSON.stringify({
          ...form,
          role: "student",
        })
      );

      await api.post("/auth/send-otp", {
        email: form.email,
      });

      toast.success(
        "OTP sent! Check your email to verify your account"
      );

      router.push("/verify-otp");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-3xl text-center">
            Register as Student
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input
              placeholder="Full Name"
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              type="email"
              placeholder="(@iitk.ac.in) Email address only"
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Password</Label>
            <Input
              type="password"
              placeholder="Password"
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Roll Number</Label>
            <Input
              placeholder="Roll Number"
              onChange={(e) =>
                setForm({
                  ...form,
                  rollNo: e.target.value,
                })
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Role</Label>
            <Input value="Student" readOnly />
          </div>

          <div className="space-y-2">
            <Label>CPI</Label>
            <Input
              placeholder="CPI"
              onChange={(e) =>
                setForm({
                  ...form,
                  cpi: e.target.value,
                })
              }
            />
          </div>
          
          <div className="space-y-2">
            <Label>Department</Label>

            <Select
              onValueChange={(value) =>
                setForm({
                  ...form,
                  department: value,
                })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select department" />
              </SelectTrigger>

              <SelectContent>
                {departments.map((dept) => (
                  <SelectItem
                    key={dept.value}
                    value={dept.value}
                  >
                    {dept.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-4">
          <Button
            className="w-full"
            onClick={register}
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </Button>

          <Link
            href="/login"
            className="text-sm text-muted-foreground hover:underline"
          >
            Already have an account? Login
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
