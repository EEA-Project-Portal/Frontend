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
              </>
            )}

            {user.role === "professor" && (
              <p><strong>Department:</strong> {user.department}</p>
            )}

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
                  <Input
                    value={form.department}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        department: e.target.value,
                      })
                    }
                  />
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

                    <div>
                      <Label>CPI</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={form.cpi}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            cpi: e.target.value,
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
