"use client";

import { useEffect, useState } from "react";
import api from "../../../../services/api";
import ProtectedRoute from "../../../../components/ProtectedRoute";
import Link from "next/link";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { toast } from "sonner";

export default function StudentPastProjects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get("projects/my-past-projects");
        setProjects(res.data);
      } catch (err) {
        toast.error("Failed to load past projects");
      }
    };

    fetch();
  }, []);

  return (
    <ProtectedRoute roles={["student"]}>
      <div className="container mx-auto py-20">
        <h1 className="text-4xl text-center mb-10">
          My Past Done Projects
        </h1>

        <div className="flex flex-col gap-6 max-w-3xl mx-auto">
          {projects.map((p) => (
            <Card
              key={p.id}
              className="transition-all hover:shadow-lg hover:scale-[1.01] active:scale-[0.99]"
            >
              {/* Clickable title */}
              <Link href={`/projects/${p.id}`}>
                <CardHeader className="cursor-pointer hover:bg-muted/50">
                  <CardTitle className="text-2xl">
                    {p.title}
                  </CardTitle>
                </CardHeader>
              </Link>

              <CardContent className="text-muted-foreground">
                {p.description}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
