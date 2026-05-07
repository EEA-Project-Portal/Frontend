"use client";

import { useEffect, useState } from "react";
import api from "../../services/api";
import ProtectedRoute from "../../components/ProtectedRoute";
import Link from "next/link";
import Navbar from "../../components/Navbar";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { toast } from "sonner";
import { Nav } from "react-day-picker";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get("/projects");
        setProjects(res.data);
      } catch (err) {
        toast.error(
          err.response?.data?.message ||
            "Failed to load projects"
        );
      }
    };

    fetchProjects();
  }, []);

  return (
    <ProtectedRoute>
      <div className="container mx-auto flex flex-col items-center bg-gray-300 min-h-screen">
        <Navbar/>
        <h1 className="py-10 text-5xl w-full text-center my-5 text-shadow-lg">
          ALL PROJECTS
        </h1>

        {/* 🔹 3-column grid */}
        <div
          className="
            px-15
            grid gap-8
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            w-full
          "
        >
          {projects.map((p) => (
            <Link
              key={p.id}
              href={`/projects/${p.id}`}
              className="block"
            >
              <Card
                className="
                  h-full cursor-pointer
                  transition-all
                  hover:shadow-xl hover:scale-[1.01]
                  active:scale-[0.99]
                "
              > 
                <CardHeader>
                  <CardTitle className="text-2xl">
                    {p.title}
                  </CardTitle>
                </CardHeader>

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
