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
  CardFooter,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";

import { toast } from "sonner";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get("/projects/my-projects");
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

  const deleteProject = async (id) => {
    try {
      await api.delete(`/projects/${id}`);
      setProjects((prev) =>
        prev.filter((p) => p.id !== id)
      );
      toast.success("Project deleted successfully");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to delete project"
      );
    }
  };

  return (
    <ProtectedRoute roles={["professor"]}>
      <div className="container mx-auto flex flex-col items-center">
        <h1 className="py-10 text-4xl">
          My Projects
        </h1>

        <div className="w-full max-w-3xl flex flex-col gap-6">
          {projects.map((p) => (
            <Card
              key={p.id}
              className="transition-all hover:shadow-lg"
            >
              <Link
                href={`/projects/${p.id}`}
                className="block"
              >
                <CardHeader className="cursor-pointer hover:bg-muted/50">
                  <CardTitle className="text-2xl">
                    {p.title}
                  </CardTitle>
                </CardHeader>
              </Link>

              <CardContent className="flex flex-col gap-3">
                <Link
                  href={`/projects/${p.id}/pending`}
                >
                  <Button
                    variant="outline"
                    className="w-full"
                  >
                    View Pending Requests
                  </Button>
                </Link>

                <Link
                  href={`/projects/${p.id}/approved`}
                >
                  <Button
                    variant="secondary"
                    className="w-full"
                  >
                    View Approved Students
                  </Button>
                </Link>
              </CardContent>

              <CardFooter>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="destructive"
                      className="w-full"
                    >
                      Delete
                    </Button>
                  </AlertDialogTrigger>

                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Delete project?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This will permanently delete
                        the project and remove all
                        associated requests.
                      </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                      <AlertDialogCancel>
                        Cancel
                      </AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() =>
                          deleteProject(p.id)
                        }
                      >
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
