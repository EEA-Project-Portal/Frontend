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

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get("/projects/pending");
        setProjects(res.data);
      } catch (err) {
        toast.error(
          err.response?.data?.message ||
            "Failed to load pending projects"
        );
      }
    };

    fetchProjects();
  }, []);

  return (
    <ProtectedRoute roles={["student"]}>
      <div className="container mx-auto flex flex-col items-center">
        <h1 className="py-20 text-4xl">
          PENDING REQUESTS
        </h1>

        <div className="w-full max-w-2xl flex flex-col gap-6">
          {projects.map((p) => (
            <Link
              key={p.id}
              href={`/projects/${p.id}`}
              className="block"
            >
              <Card
                className="cursor-pointer transition-all
                           hover:shadow-lg hover:scale-[1.01]
                           active:scale-[0.99]"
              >
                <CardHeader>
                  <CardTitle className="text-2xl">
                    {p.title}
                  </CardTitle>
                </CardHeader>

                {p.description && (
                  <CardContent className="text-muted-foreground text-base">
                    {p.description}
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
