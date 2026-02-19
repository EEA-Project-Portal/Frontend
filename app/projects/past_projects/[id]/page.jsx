"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../../../services/api";
import ProtectedRoute from "../../../../components/ProtectedRoute";
import { useAuth } from "../../../../context/AuthContext";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";


import { toast } from "sonner";

export default function ProjectDetail() {
  const { id } = useParams();
  const { user } = useAuth();

  const [project, setProject] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("projects/past-projects");
        const proj = res.data.find(
          (p) => p.id === parseInt(id)
        );

        setProject(proj);

      } catch {
        toast.error("Failed to load project");
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchData();
  }, [id, user]);

  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (!project) return <p className="text-center py-10">Project not found</p>;

  return (
    <ProtectedRoute>
      <div className="container mx-auto py-10 flex justify-center">
        <Card className="w-full max-w-3xl">
          <CardHeader>
            <CardTitle className="text-3xl flex items-center justify-center gap-3">
              {project.title}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            <p>{project.description}</p>

            <p className="text-sm text-muted-foreground">
              <strong>Materials:</strong>{" "}
              {project.materials || "Not added yet"}
            </p>

            {project.professor && (
              <Card className="bg-muted">
                <CardHeader className="justify-center">
                  <CardTitle className="text-xl">
                    Professor Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-1">
                  <p><strong>Name:</strong> {project.professor.name}</p>
                  <p><strong>Email:</strong> {project.professor.email}</p>
                  <p><strong>Department:</strong> {project.professor.department}</p>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
