"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../../services/api";
import ProtectedRoute from "../../../components/ProtectedRoute";
import { useAuth } from "../../../context/AuthContext";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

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

export default function ProjectDetail() {
  const { id } = useParams();
  const { user } = useAuth();

  const [project, setProject] = useState(null);
  const [status, setStatus] = useState("none");
  const [message, setMessage] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: "",
    description: "",
    materials: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/projects");
        const proj = res.data.find(
          (p) => p.id === parseInt(id)
        );

        setProject(proj);

        if (proj) {
          setEditData({
            title: proj.title,
            description: proj.description,
            materials: proj.materials || "",
          });
        }

        if (user?.role === "student") {
          const pendingRes = await api.get("/projects/pending");
          const approvedRes = await api.get("/projects/approved");

          if (approvedRes.data.some(p => p.id === parseInt(id)))
            setStatus("approved");
          else if (pendingRes.data.some(p => p.id === parseInt(id)))
            setStatus("pending");
          else
            setStatus("none");
        }
      } catch {
        toast.error("Failed to load project");
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchData();
  }, [id, user]);

  const requestProject = async () => {
    try {
      await api.post(`/requests/project/${id}`, { message });
      toast.success("Project requested");
      setStatus("pending");
    } catch (err) {
      toast.error(err.response?.data?.message || "Request failed");
    }
  };

  const withdrawRequest = async () => {
    try {
      await api.delete(`/requests/withdraw/${id}`);
      toast.success("Request withdrawn");
      setStatus("none");
    } catch (err) {
      toast.error(err.response?.data?.message || "Withdraw failed");
    }
  };

  const updateProject = async () => {
    try {
      await api.put(`/projects/${id}`, editData);
      setProject({ ...project, ...editData });
      setIsEditing(false);
      toast.success("Project updated successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  };

  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (!project) return <p className="text-center py-10">Project not found</p>;

  return (
    <ProtectedRoute>
      <div className="container mx-auto py-10 flex justify-center">
        <Card className="w-full max-w-3xl">
          <CardHeader>
            <CardTitle className="text-3xl flex items-center justify-center gap-3">
              {project.title}

              {user?.role === "student" && status === "approved" && (
                <Badge className="bg-green-600 text-white">Approved</Badge>
              )}

              {user?.role === "student" && status === "pending" && (
                <Badge variant="secondary">Pending</Badge>
              )}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            <p>{project.description}</p>

            <p className="text-sm text-muted-foreground">
              <strong>Materials:</strong>{" "}
              {project.materials || "Not added yet"}
            </p>

            {project.professor && (
              <Card className="bg-muted">
                <CardHeader className="justify-center">
                  <CardTitle className="text-xl">
                    Professor Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-1">
                  <p><strong>Name:</strong> {project.professor.name}</p>
                  <p><strong>Email:</strong> {project.professor.email}</p>
                  <p><strong>Department:</strong> {project.professor.department}</p>
                </CardContent>
              </Card>
            )}

            {user?.role === "professor" &&
              user.id === project.professor_id && (
                <Button onClick={() => setIsEditing(true)}>
                  Edit Project
                </Button>
              )}

            {isEditing && (
              <Card className="border">
                <CardHeader>
                  <CardTitle>Edit Project</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div>
                    <Label>Title</Label>
                    <Input
                      value={editData.title}
                      onChange={(e) =>
                        setEditData({ ...editData, title: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <Label>Description</Label>
                    <Textarea
                      rows={4}
                      value={editData.description}
                      onChange={(e) =>
                        setEditData({ ...editData, description: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <Label>Materials</Label>
                    <Input
                      value={editData.materials}
                      onChange={(e) =>
                        setEditData({ ...editData, materials: e.target.value })
                      }
                    />
                  </div>
                </CardContent>

                <CardFooter className="flex justify-end gap-2">
                  <Button onClick={updateProject}>Save</Button>
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                </CardFooter>
              </Card>
            )}

            {user?.role === "student" && (
              <>
                {!user.approved && (
                  <Badge variant="destructive">
                    Waiting for Admin Verification
                  </Badge>
                )}

                {user.approved && status === "none" && (
                  <div className="space-y-3">
                    <Textarea
                      placeholder="Why are you interested?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                    <Button onClick={requestProject}>Request Project</Button>
                  </div>
                )}

                {status === "pending" && (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive">Withdraw</Button>
                    </AlertDialogTrigger>

                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Withdraw request?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          This will withdraw your request for this project.
                        </AlertDialogDescription>
                      </AlertDialogHeader>

                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={withdrawRequest}>
                          Withdraw
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}

                {status === "approved" && (
                  <Badge className="bg-green-600 text-white">
                    You are approved for this project
                  </Badge>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
