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

export default function AllProjects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    api.get("/admin/projects").then((res) =>
      setProjects(res.data)
    );
  }, []);

  return (
    <ProtectedRoute roles={["admin"]}>
      <div className="min-h-screen px-6 py-10">
        <h1 className="text-4xl font-semibold my-8 text-center">
          Projects
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mt-20">
          {projects.map((p) => (
            <Card
              key={p.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-xl">
                  {p.title}
                  <Badge variant="secondary">
                    ID: {p.id}
                  </Badge>
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-3 text-base">
                <p className="text-muted-foreground line-clamp-3">
                  {p.description}
                </p>

                <p>
                  <strong>Professor ID:</strong>{" "}
                  {p.professor_id}
                </p>
              </CardContent>
            </Card>
          ))}

          {projects.length === 0 && (
            <p className="col-span-full text-center text-muted-foreground">
              No projects found
            </p>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
