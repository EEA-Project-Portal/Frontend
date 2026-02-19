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

  const markAsCompleted = async (id) => {
    try {
      await api.post(`/projects/done/${id}`);
      setProjects((prev) =>
        prev.map((p) => (p.id === id ? { ...p, done: true } : p))
      );
      toast.success("Project marked as completed");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to mark project as completed"
      );
    }
  };

  const stopRequest = async (id) => {
    try {
      await api.post(`/projects/stop-requests/${id}`);
      setProjects((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, canRequest: false } : p
        )
      );
      toast.success("Requests stopped for project");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to stop requests for project"
      );
    }
  };

  const resumeRequest = async (id) => {
    try {
      await api.post(`/projects/start-requests/${id}`);
      setProjects((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, canRequest: true } : p
        )
      );
      toast.success("Requests resumed for project");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to resume requests for project"
      );
    }
  };

  return (
    <ProtectedRoute roles={["professor"]}>
      <div className="container mx-auto flex flex-col items-center">
        <h1 className="py-20 text-4xl">
          My Projects
        </h1>

        <div className="w-full max-w-3xl flex flex-col gap-6 mb-10">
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

              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {!p.done && <Link
                  href={`/projects/${p.id}/pending`}
                >
                  <Button
                    variant="outline"
                    className="w-full"
                  >
                    View Pending Requests
                  </Button>
                </Link> }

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
                {!p.done && <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full text-white bg-green-600 hover:bg-green-700 hover:text-white"
                    >
                      Mark as Completed
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Mark project as completed?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This will notify all approved
                        students that the project has
                        been completed.
                      </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                      <AlertDialogCancel>
                        Cancel
                      </AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() =>
                          markAsCompleted(p.id)
                        }
                      >
                        Mark as Completed
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog> }

                {!p.done && p.canRequest && <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full bg-red-600 text-white hover:bg-red-700 hover:text-white"
                    > 
                      Stop Requests
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Stop requests for this
                        project?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This will prevent any new
                        students from requesting to
                        join this project.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>
                        Cancel
                      </AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() =>
                          stopRequest(p.id)
                        }
                      >
                        Stop Requests
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog> }

                {!p.done && !p.canRequest && <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full bg-green-600 text-white hover:bg-green-700 hover:text-white"
                    >
                      Resume Requests
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Resume requests for this
                        project?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This will allow new
                        students to request to join
                        this project.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>
                        Cancel
                      </AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() =>
                          resumeRequest(p.id)
                        }
                      >
                        Resume Requests
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog> }
                
              </CardContent>

              <CardFooter>
                {!p.done ? <AlertDialog>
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
                </AlertDialog> : <div className="w-full text-center font-bold">Project Completed</div>}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
