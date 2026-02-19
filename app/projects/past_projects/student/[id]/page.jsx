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

export default function PastProjectsOfProfessor() {
  const { id } = useParams();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get(
          `projects/past-projects/${id}`
        );
        setProjects(res.data);
      } catch (err) {
        toast.error(
          err.response?.data?.message ||
            "Failed to load past projects"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [id]);

  return (
    <ProtectedRoute>
      <div className="container mx-auto py-10">
        <h1 className="text-4xl text-center mb-10">
          Professor’s Past Projects
        </h1>

        {loading && (
          <p className="text-center text-muted-foreground">
            Loading projects...
          </p>
        )}

        {!loading && projects.length === 0 && (
          <p className="text-center text-muted-foreground">
            No past projects found
          </p>
        )}

        <div className="flex flex-col gap-6 max-w-3xl mx-auto">
          {projects.map((p) => (
            <Link
              key={p.id}
              href={`/past_projects/${p.id}`}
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
                  <CardContent className="text-muted-foreground">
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
