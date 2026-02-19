"use client";

import { use, useState } from "react";
import api from "../../services/api";
import ProtectedRoute from "../../components/ProtectedRoute";
import { useAuth } from "../../context/AuthContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function RoleChange() {
  const { user } = useAuth();
  const [role, setRole] = useState("");
  const [reason, setReason] = useState("");
  const router = useRouter();

  const submit = async () => {
    try {
      await api.post("/role-change/request", {
        requestedRole: role,
        reason,
      });

      toast.success("Role change request submitted");
      router.push("/profile");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    }
  };

  return (
    <ProtectedRoute>
      <div className="max-w-lg mx-auto py-10 space-y-4">
        <h1 className="text-3xl font-bold">Request Role Change</h1>

        <select
          className="border p-2 w-full"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">Select new role</option>
          {user?.role === "student" && (
            <option value="professor">Professor</option>
          )}
          {user?.role === "professor" && (
            <option value="student">Student</option>
          )}
        </select>

        <Textarea
          placeholder="Reason for role change"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        <Button onClick={submit}>Submit Request</Button>
      </div>
    </ProtectedRoute>
  );
}
