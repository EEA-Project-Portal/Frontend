"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "../../components/ProtectedRoute";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { toast } from "sonner";
import Link from "next/link";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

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

export default function Profile() {
  const { user, logout, setUser } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: "",
    department: "",
    rollNo: "",
    cpi: "",
  });

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        department: user.department || "",
        rollNo: user.rollNo || "",
        cpi: user.cpi || "",
      });
    }
  }, [user]);

  const handleSave = async () => {
    try {
      await api.put("/auth/profile", form);

      const { data } = await api.get("/auth/profile");
      setUser(data);

      toast.success("Profile updated successfully");
      setIsEditing(false);
    } catch (err) {
      console.error(err);
      toast.error(
        err.response?.data?.message || "Update failed"
      );
    }
  };

  if (!user) return null;

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex items-center justify-center px-4">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl">
              Profile
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-3 text-xl">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role: </strong>
              {user.role.charAt(0).toUpperCase() +
                user.role.slice(1)}
            </p>

            {user.role === "student" && (
              <>
                <p><strong>Roll No:</strong> {user.rollNo}</p>
                <p><strong>Department:</strong> {user.department}</p>
                <p><strong>CPI:</strong> {user.cpi}</p>
              </>
            )}

            {user.role === "professor" && (
              <p><strong>Department:</strong> {user.department}</p>
            )}

            <p className="flex gap-2 items-center">
              <strong>Status:</strong>
              {user.approved ? (
                <Badge className="bg-green-600 text-white">
                  Verified
                </Badge>
              ) : (
                <Badge variant="secondary">
                  Pending Admin Verification
                </Badge>
              )}
            </p>

            <Button onClick={() => setIsEditing(true)}>
              Edit Profile
            </Button>
          </CardContent>

          {isEditing && (
            <Card className="border-t mx-4">
              <CardHeader>
                <CardTitle>Edit Profile</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div>
                  <Label>Name</Label>
                  <Input
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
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

                {user.role === "student" && (
                  <>
                    <div>
                      <Label>Roll No</Label>
                      <Input
                        value={form.rollNo}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            rollNo: e.target.value,
                          })
                        }
                      />
                    </div>
                  </>
                )}
              </CardContent>

              <CardFooter className="flex justify-end gap-2">
                <Button onClick={handleSave}>
                  Save
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </Button>
              </CardFooter>
            </Card>
          )}

          <CardFooter className="flex justify-end gap-5">
            <Button asChild variant="outline">
              <Link href="/role-change">Request Role Change</Link>
            </Button>
            <Button
              variant="destructive"
              onClick={logout}
            >
              Logout
            </Button>
          </CardFooter>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
