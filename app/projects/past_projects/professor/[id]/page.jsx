"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../../../../services/api";
import ProtectedRoute from "../../../../../components/ProtectedRoute";
import Link from "next/link";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { toast } from "sonner";

export default function PastProjectsByStudent() {
  const { id } = useParams();
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get(
          `projects/professor/past-projects/${id}`
        );
        setProjects(res.data);
      } catch (err) {
        toast.error("Failed to load past projects");
      }
    };

    fetch();
  }, [id]);

  return (
    <ProtectedRoute>
      <div className="container mx-auto py-20">
        <h1 className="text-4xl text-center mb-10">
          Student's Past Done Projects
        </h1>

        <div className="flex flex-col gap-6 max-w-3xl mx-auto">
          {projects.map((p) => (
            <Card
              key={p.id}
              className="transition-all hover:shadow-lg hover:scale-[1.01] active:scale-[0.99]"
            >
              <CardHeader>
                <CardTitle className="text-2xl">
                  {p.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="text-muted-foreground">
                {p.description}
              </CardContent>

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
            </Card>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
