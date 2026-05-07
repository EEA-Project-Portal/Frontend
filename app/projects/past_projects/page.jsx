"use client";

import { useEffect, useState } from "react";
import api from "../../../services/api";
import ProtectedRoute from "../../../components/ProtectedRoute";
import Link from "next/link";
import Navbar from "../../../components/Navbar";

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
      <div className="container mx-auto flex flex-col items-center bg-gray-300 min-h-screen">
        <Navbar/>
        <h1 className="py-10 text-5xl w-full text-center my-5 text-shadow-lg">
          ALL PAST PROJECTS
        </h1>

        <div className="w-full px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto">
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
