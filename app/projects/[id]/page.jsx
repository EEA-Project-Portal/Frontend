"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../../services/api";
import ProtectedRoute from "../../../components/ProtectedRoute";
import { useAuth } from "../../../context/AuthContext";
import Link from "next/link";
import Navbar from "../../../components/Navbar";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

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
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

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
  const [requesting, setRequesting] = useState(false);

  const [announcements, setAnnouncements] = useState([]);
  const [annTitle, setAnnTitle] = useState("");
  const [annMsg, setAnnMsg] = useState("");

  const [isEditing, setIsEditing] = useState(false);

  const [editData, setEditData] = useState({
    title: "",
    description: "",
    prereq: "",
    req_deadline: null,
    materials: "",
    canRequest: true,
    done: false,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let res = await api.get("/projects");
        if(!res.data.some(p => p.id === parseInt(id))) {
          res = await api.get("/projects/past-projects");
        }
        const proj = res.data.find(p => p.id === parseInt(id));

        setProject(proj);

        if (proj) {
          setEditData({
            title: proj.title,
            description: proj.description,
            prereq: proj.prereq || "",
            req_deadline: proj.req_deadline ? new Date(proj.req_deadline) : null,
            materials: proj.materials || "",
            canRequest: proj.canRequest,
            done: proj.done,

          });
        }
      } catch {
        toast.error("Failed to load project");
      }

      try {
        const annRes = await api.get(`/announcements/project/${id}`);
        setAnnouncements(annRes.data);
      } catch {
        toast.error("Failed to load announcements");
      }

      if (user?.role === "student") {
        try {
          const pendingRes = await api.get("/projects/pending");
          const approvedRes = await api.get("/projects/approved");

          if (approvedRes.data.some(p => p.id === parseInt(id)))
            setStatus("approved");
          else if (pendingRes.data.some(p => p.id === parseInt(id)))
            setStatus("pending");
          else setStatus("none");
        } catch {
          toast.error("Failed to load status");
        }
      }

      setLoading(false);
    };

    if (user) fetchData();
  }, [id, user]);

  const updateProject = async () => {
    try {
      await api.put(`/projects/${id}`, {
        ...editData,
        req_deadline: editData.req_deadline
          ? editData.req_deadline.toISOString().slice(0,10)
          : null,
      });

      setProject(prev => ({
        ...prev,
        ...editData,
        req_deadline: editData.req_deadline,
      }));

      setIsEditing(false);
      toast.success("Project updated");
    } catch {
      toast.error("Update failed");
    }
  };

  const requestProject = async () => {
    setRequesting(true);
    try {
      await api.post(`/requests/project/${id}`, { message });
      toast.success("Project requested");
      setStatus("pending");
    } catch (err) {
      toast.error(err.response?.data?.message || "Request failed");
    } finally {
      setRequesting(false);
    }
  };

  const withdrawRequest = async () => {
    try {
      await api.delete(`/requests/withdraw/${id}`);
      toast.success("Request withdrawn");
      setStatus("none");
    } catch {
      toast.error("Withdraw failed");
    }
  };

  const addAnnouncement = async () => {
    if (!annTitle || !annMsg) return toast.error("Fill all fields");

    try {
      const res = await api.post(`/announcements/project/${id}`, {
        title: annTitle,
        message: annMsg,
      });

      setAnnouncements(prev => [res.data, ...prev]);
      setAnnTitle("");
      setAnnMsg("");
      toast.success("Announcement added");
    } catch {
      toast.error("Failed to add announcement");
    }
  };

  const deleteAnnouncement = async (aid) => {
    try {
      await api.delete(`/announcements/${aid}`);
      setAnnouncements(prev => prev.filter(a => a.id !== aid));
      toast.success("Deleted");
    } catch {
      toast.error("Delete failed");
    }
  };

  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (!project) return <p className="text-center py-10">Project not found</p>;

  return (
    <ProtectedRoute>
      <Navbar/>
      <div className="container mx-auto py-10 flex justify-center bg-gray-300 min-h-screen">
        <Card className="w-full max-w-3xl">
          <CardHeader>
            <CardTitle className="text-3xl text-center">
              {project.title}
            </CardTitle>
          </CardHeader>

          <CardContent>

            <Tabs defaultValue="details">

              <TabsList className="grid grid-cols-2 w-full">
                <TabsTrigger value="details">Details</TabsTrigger>

                {(user?.role === "professor" || status === "approved") && (
                  <TabsTrigger value="announcements">Announcements</TabsTrigger>
                )}
              </TabsList>

              <TabsContent value="details" className="space-y-6 mt-4">

                <p><strong>Description:</strong> {project.description}</p>
                <p><strong>Prerequisites:</strong> {project.prereq || "Not added yet"}</p>
                <p><strong>Materials:</strong> {project.materials || "Not added yet"}</p>

                <p>
                  <strong>Request Deadline:</strong>{" "}
                  {project.req_deadline
                    ? new Date(project.req_deadline).toLocaleDateString()
                    : "Not set"}
                </p>

                <strong>Status: </strong>{status==="none" ? <Badge>None</Badge> : status==="pending" ? <Badge className="bg-yellow-400 text-black">Pending</Badge> : <Badge className="bg-green-700">Approved</Badge>}
                <br/>

                {user?.role==="student" && project.professor && (
                  <Card className="bg-gray-200">
                    <CardHeader>
                      <CardTitle className="text-xl text-center">
                        Professor Details
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-2">
                      <p><strong>Name:</strong> {project.professor.name}</p>
                      <p><strong>Email:</strong> {project.professor.email}</p>
                      <p><strong>Department:</strong> {project.professor.department}</p>

                      <Button asChild className="w-full mt-4">
                        <Link href={`/projects/past_projects/student/${project.professor.id}`}>
                          View Professor's Past Projects
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {user?.role === "student" && status === "none" && project.canRequest && (
                  <>
                    <Textarea value={message} placeholder="Why you want this project?" onChange={(e)=>setMessage(e.target.value)} />
                    <Button onClick={requestProject} disabled={requesting}>
                      {requesting ? "Requesting..." : "Request"}
                    </Button>
                  </>
                )}

                {status === "pending" && (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive">Withdraw</Button>
                    </AlertDialogTrigger>

                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure you want to withdraw your request?</AlertDialogTitle>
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

                {isEditing && user?.role === "professor" && (

                  <Card className="border mt-6">
                    <CardHeader>
                      <CardTitle>Edit Project</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">

                      <div>
                        <Label>Title</Label>
                        <Input value={editData.title}
                          onChange={e=>setEditData({...editData,title:e.target.value})}/>
                      </div>

                      <div>
                        <Label>Description</Label>
                        <Textarea value={editData.description}
                          onChange={e=>setEditData({...editData,description:e.target.value})}/>
                      </div>

                      <div>
                        <Label>Prerequisites</Label>
                        <Input value={editData.prereq}
                          onChange={e=>setEditData({...editData,prereq:e.target.value})}/>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Label>Request Deadline</Label>

                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className={cn("justify-start text-left",!editData.req_deadline && "text-muted-foreground")}>
                              <CalendarIcon className="mr-2 h-4 w-4"/>
                              {editData.req_deadline ? format(editData.req_deadline,"PPP") : "Pick a date"}
                            </Button>
                          </PopoverTrigger>

                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={editData.req_deadline}
                              onSelect={(d)=>setEditData({...editData,req_deadline:d})}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div>
                        <Label>Materials</Label>
                        <Input value={editData.materials}
                          onChange={e=>setEditData({...editData,materials:e.target.value})}/>
                      </div>

                    </CardContent>

                    <CardFooter className="flex justify-end gap-2">
                      <Button variant="outline" onClick={()=>setIsEditing(false)}>Cancel</Button>
                      <Button onClick={updateProject}>Save</Button>
                    </CardFooter>

                  </Card>
                )}

                {user?.role==="professor" && !isEditing && (
                  <Button onClick={()=>setIsEditing(true)}>Edit Project</Button>
                )}

              </TabsContent>

              <TabsContent value="announcements" className="space-y-4 mt-4">

              {announcements.length === 0 ? (
                <p className="text-center text-gray-500">
                  No announcements yet.
                </p>
              ) : (
                announcements.map((a) => (
                  <Card key={a.id}>
                    <CardHeader className="flex justify-between flex-row">
                      <CardTitle>{a.title}</CardTitle>

                      {user?.role === "professor" && (
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => deleteAnnouncement(a.id)}
                        >
                          Delete
                        </Button>
                      )}
                    </CardHeader>

                    <CardContent>{a.message}</CardContent>
                  </Card>
                ))
              )}

              {user?.role === "professor" && (
                <Card>
                  <CardHeader>
                    <CardTitle>Add Announcement</CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    <Input
                      value={annTitle}
                      onChange={(e) => setAnnTitle(e.target.value)}
                      placeholder="Title"
                    />
                    <Textarea
                      value={annMsg}
                      onChange={(e) => setAnnMsg(e.target.value)}
                      placeholder="Message"
                    />
                    <Button onClick={addAnnouncement}>Publish</Button>
                  </CardContent>
                </Card>
              )}

            </TabsContent>
            </Tabs>

          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
