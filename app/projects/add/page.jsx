"use client";

import { useState } from "react";
import api from "../../../services/api";
import ProtectedRoute from "../../../components/ProtectedRoute";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../context/AuthContext";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

import { toast } from "sonner";

export default function AddProject() {
  const { user } = useAuth();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [resources, setResources] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title || !description) {
      toast.error("Title and description are required");
      return;
    }

    try {
      setLoading(true);

      await api.post("/projects", {
        title,
        description,
        materials: resources,
      });

      toast.success("Project added successfully");
      router.push("/projects/offered");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to add project"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute roles={["professor"]}>
      <div className="container mx-auto flex justify-center py-30">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle className="text-3xl">
              Add New Project
            </CardTitle>
          </CardHeader>

          <CardContent className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <Label htmlFor="title">
                Project Title
              </Label>
              <Input
                id="title"
                placeholder="Title of the project"
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="description">
                Project Description
              </Label>
              <Textarea
                id="description"
                placeholder="Describe the project, goals, and expectations"
                rows={5}
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="resources">
                Resources (optional)
              </Label>
              <Input
                id="resources"
                placeholder="GitHub link, datasets, papers, reading material, etc."
                value={resources}
                onChange={(e) =>
                  setResources(e.target.value)
                }
              />
            </div>
          </CardContent>

          <CardFooter className="flex justify-end">
            <Button
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Project"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
