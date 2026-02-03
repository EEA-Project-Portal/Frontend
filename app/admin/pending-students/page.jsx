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

export default function PendingStudents() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    api.get("/admin/pending-students").then((res) =>
      setStudents(res.data)
    );
  }, []);

  const approveStudent = async (id) => {
    await api.put(`/admin/approve-student/${id}`);
    setStudents((prev) =>
      prev.filter((s) => s.id !== id)
    );
  };

  return (
    <ProtectedRoute roles={["admin"]}>
      <div className="min-h-screen px-6 py-10">
        <h1 className="text-4xl font-semibold my-8 text-center">
          Pending Student Verifications
        </h1>

        {students.length === 0 && (
          <p className="text-center text-muted-foreground">
            No pending students 🎉
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl text-2xl mx-auto mt-20">
          {students.map((s) => (
            <Card
              key={s.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {s.name}
                  <Badge variant="secondary">
                    Pending
                  </Badge>
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-2 text-lg">
                <p>
                  <strong>Email:</strong> {s.email}
                </p>
                <p>
                  <strong>Department:</strong>{" "}
                  {s.department}
                </p>
                <p>
                  <strong>Roll Number:</strong>{" "}
                  {s.rollNo}
                </p>
                <p>
                  <strong>CPI:</strong> {s.cpi}
                </p>
              </CardContent>

              <CardFooter>
                <Button
                  className="w-full"
                  onClick={() => approveStudent(s.id)}
                >
                  Approve Student
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
