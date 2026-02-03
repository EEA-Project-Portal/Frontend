"use client";

import { useEffect, useState } from "react";
import api from "../../../services/api";
import ProtectedRoute from "../../../components/ProtectedRoute";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

export default function AllStudents() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    api.get("/admin/students").then((res) =>
      setStudents(res.data)
    );
  }, []);

  return (
    <ProtectedRoute roles={["admin"]}>
      <div className="min-h-screen px-6 py-10">
        <h1 className="text-4xl font-semibold my-8 text-center">
          Students
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl text-2xl mx-auto mt-20">
          {students.map((s) => (
            <Card
              key={s.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {s.name}
                  {s.approved ? (
                    <Badge variant="success">
                      Verified
                    </Badge>
                  ) : (
                    <Badge variant="secondary">
                      Not Verified
                    </Badge>
                  )}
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
            </Card>
          ))}

          {students.length === 0 && (
            <p className="col-span-full text-center text-muted-foreground">
              No students found
            </p>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
