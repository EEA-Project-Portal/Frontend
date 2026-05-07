"use client";

import { useEffect, useState } from "react";
import api from "../../../../services/api";
import ProtectedRoute from "../../../../components/ProtectedRoute";
import Link from "next/link";
import Navbar from "../../../../components/Navbar";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function ProfessorPastProjects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get("projects/professor/my-past-projects");
        setProjects(res.data);
      } catch (err) {
        toast.error("Failed to load past projects");
      }
    };

    fetch();
  }, []);

  return (
    <ProtectedRoute roles={["professor"]}>
      <div className="container mx-auto flex flex-col items-center bg-gray-300 min-h-screen">
        <Navbar/>
        <h1 className="py-10 text-5xl w-full text-center my-5 text-shadow-lg">
          MY PAST PROJECTS
        </h1>

        <div className="w-full px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto">
          {projects.map((p) => (
            <Card
              key={p.id}
              className="transition-all hover:shadow-lg hover:scale-[1.01] active:scale-[0.99]"
            >
              {/* Clickable project */}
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

              <CardFooter>
                <Link
                  href={`/projects/${p.id}/approved`}
                  className="w-full"
                >
                  <Button variant="secondary" className="w-full">
                    View Approved Students
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
