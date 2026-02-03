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

export default function AllProfessors() {
  const [professors, setProfessors] = useState([]);

  useEffect(() => {
    api.get("/admin/professors").then((res) =>
      setProfessors(res.data)
    );
  }, []);

  return (
    <ProtectedRoute roles={["admin"]}>
      <div className="min-h-screen px-6 py-10">
        <h1 className="text-4xl font-semibold my-8 text-center">
          Professors
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mt-20">
          {professors.map((p) => (
            <Card
              key={p.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-2xl">
                  {p.name}
                  <Badge variant="secondary">
                    ID: {p.id}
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
            </Card>
          ))}

          {professors.length === 0 && (
            <p className="col-span-full text-center text-muted-foreground">
              No professors found
            </p>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
