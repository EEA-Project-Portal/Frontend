"use client";

import { useEffect, useState } from "react";
import api from "../../../services/api";
import ProtectedRoute from "../../../components/ProtectedRoute";
import Link from "next/link";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { toast } from "sonner";

export default function PastProjects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get("projects/past-projects");
        setProjects(res.data);
      } catch (err) {
        toast.error("Failed to load past projects");
      }
    };

    fetchProjects();
  }, []);

  return (
    <ProtectedRoute>
      <div className="container mx-auto py-20">
        <h1 className="text-4xl text-center mb-10">
          All Past Projects
        </h1>

        <div className="flex flex-col gap-6 max-w-3xl mx-auto">
          {projects.map((p) => (
            <Link key={p.id} href={`/projects/past_projects/${p.id}`}>
            <Card
              key={p.id}
              className="transition-all hover:shadow-lg hover:scale-[1.01] active:scale-[0.99]"
            >
              {/* Clickable title */}
              
                <CardHeader className="cursor-pointer hover:bg-muted/50">
                  <CardTitle className="text-2xl">
                    {p.title}
                  </CardTitle>
                </CardHeader>
              

              {p.description && (
                <CardContent className="text-muted-foreground">
                  {p.description}
                </CardContent>
              )}

              {p.professor && (
                <CardContent className="space-y-1 text-lg text-muted-foreground">
                  <p>
                    <strong>Professor:</strong>{" "}
                    {p.professor.name}
                  </p>
                  <p>
                    <strong>Department:</strong>{" "}
                    {p.professor.department}
                  </p>
                </CardContent>
              )}
            </Card>
            </Link>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
