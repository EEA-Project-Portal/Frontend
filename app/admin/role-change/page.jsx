"use client";

import { useEffect, useState } from "react";
import api from "../../../services/api";
import ProtectedRoute from "../../../components/ProtectedRoute";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function RoleChangeAdmin() {
  const [requests, setRequests] = useState([]);

  const load = async () => {
    const res = await api.get("/role-change/admin");
    setRequests(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const approve = async (id) => {
    await api.post(`/role-change/admin/approve/${id}`);
    toast.success("Approved");
    load();
  };

  const reject = async (id) => {
    await api.post(`/role-change/admin/reject/${id}`);
    toast.success("Rejected");
    load();
  };

  return (
    <ProtectedRoute roles={["admin"]}>
      <div className="max-w-4xl mx-auto py-10">
        <h1 className="text-3xl font-bold mb-6">
          Role Change Requests
        </h1>

        {requests.map((r) => (
          <div
            key={r.id}
            className="border p-4 rounded mb-4"
          >
            <p><strong>User:</strong> {r.user.name}</p>
            <p><strong>Email:</strong> {r.user.email}</p>
            <p>
              <strong>Change:</strong>{" "}
              {r.currentRole} → {r.requestedRole}
            </p>
            <p><strong>Reason:</strong> {r.reason}</p>

            {r.status === "pending" && (
              <div className="flex gap-3 mt-3">
                <Button onClick={() => approve(r.id)}>
                  Approve
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => reject(r.id)}
                >
                  Reject
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </ProtectedRoute>
  );
}
