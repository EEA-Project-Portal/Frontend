"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../../../../services/api";
import ProtectedRoute from "../../../../../components/ProtectedRoute";
import Link from "next/link";
import Navbar from "../../../../../components/Navbar";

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
      <div className="container mx-auto flex flex-col items-center bg-gray-300 min-h-screen">
        <Navbar/>
        <h1 className="py-10 text-5xl w-full text-center my-5 text-shadow-lg">
          Student's Past Done Projects
        </h1>

        <div className="w-full px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto">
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
