"use client";

import { useState } from "react";
import api from "../../../services/api";
import ProtectedRoute from "../../../components/ProtectedRoute";
import { useRouter } from "next/navigation";
import Navbar from "../../../components/Navbar";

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

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Calendar } from "@/components/ui/calendar";

import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

import { toast } from "sonner";
import { Nav } from "react-day-picker";

export default function AddProject() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [prerequisites, setPrerequisites] = useState("");
  const [deadline, setDeadline] = useState();
  const [resources, setResources] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title || !description || !prerequisites || !deadline) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);

      await api.post("/projects", {
        title,
        description,
        prereq: prerequisites,
        req_deadline: deadline,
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
      <Navbar/>
      <div className="container mx-auto flex justify-center pt-9 bg-gray-300">
        <Card className="w-full max-w-2xl mb-4">
          <CardHeader>
            <CardTitle className="text-3xl text-center text-shadow-md">
              ADD NEW PROJECT
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-5">

            {/* TITLE */}
            <div>
              <Label className="mb-2">Project Title *</Label>
              <Input
                value={title}
                placeholder="Enter project title"
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {/* DESCRIPTION */}
            <div>
              <Label className="mb-2">Description *</Label>
              <Textarea
                rows={4}
                value={description}
                placeholder="Describe the project in detail"
                onChange={(e) =>
                  setDescription(e.target.value)
                }
              />
            </div>

            {/* PREREQUISITES */}
            <div>
              <Label className="mb-2">Pre-requisites *</Label>
              <Textarea
                rows={3}
                placeholder="Skills / Courses / CPI requirements, etc."
                value={prerequisites}
                onChange={(e) =>
                  setPrerequisites(e.target.value)
                }
              />
            </div>

            {/* DEADLINE PICKER */}
            <div>
              <Label className="mb-2">Request Deadline (Date upto which students can apply) *</Label>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {deadline
                      ? format(deadline, "PPP")
                      : "Pick a date"}
                  </Button>
                </PopoverTrigger>

                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={deadline}
                    onSelect={setDeadline}
                    initialFocus
                    disabled={{ before: new Date() }}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* RESOURCES */}
            <div>
              <Label className="mb-2">Resources (optional)</Label>
              <Input
                value={resources}
                onChange={(e) =>
                  setResources(e.target.value)
                }
              />
            </div>
          </CardContent>

          <CardFooter className="flex justify-end">
            <Button onClick={handleSubmit} disabled={loading}>
              {loading ? "Adding..." : "Add Project"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
