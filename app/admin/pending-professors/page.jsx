"use client";

import { useEffect, useState } from "react";
import api from "../../../services/api";
import ProtectedRoute from "../../../components/ProtectedRoute";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function PendingProfessors() {
  const [professors, setProfessors] = useState([]);

  useEffect(() => {
    api
      .get("/admin/pending-professors")
      .then((res) => setProfessors(res.data))
      .catch(() =>
        toast.error("Failed to load professors")
      );
  }, []);

  const approveProfessor = async (id) => {
    try {
      await api.put(`/admin/approve-professor/${id}`);
      toast.success("Professor approved");

      setProfessors((prev) =>
        prev.filter((p) => p.id !== id)
      );
    } catch (err) {
      toast.error("Approval failed");
    }
  };

  return (
    <ProtectedRoute roles={["admin"]}>
      <div className="min-h-screen px-6 py-10">
        <h1 className="text-4xl font-semibold my-8 text-center">
          Pending Professor Verifications
        </h1>

        {professors.length === 0 && (
          <p className="text-center text-muted-foreground">
            No pending professors
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mt-20">
          {professors.map((p) => (
            <Card
              key={p.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {p.name}
                  <Badge variant="secondary">
                    Pending
                  </Badge>
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-2 text-lg">
                <p>
                  <strong>Email:</strong> {p.email}
                </p>
                <p>
                  <strong>Department:</strong>{" "}
                  {p.department}
                </p>
              </CardContent>

              <CardFooter>
                <Button
                  className="w-full"
                  onClick={() =>
                    approveProfessor(p.id)
                  }
                >
                  Approve Professor
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
