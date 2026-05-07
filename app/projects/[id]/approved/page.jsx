"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../../../services/api";
import ProtectedRoute from "../../../../components/ProtectedRoute";
import Navbar from "../../../../components/Navbar";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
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
import Link from "next/link";

export default function ApprovedStudents() {
  const { id } = useParams();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await api.get(
          `/projects/approved-students/${id}`
        );
        setStudents(res.data);
      } catch (err) {
        toast.error(
          err.response?.data?.message ||
            "Failed to load students"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, [id]);

  const removeStudent = async (requestId) => {
    try {
      await api.post(`/requests/decline/${requestId}`);
      setStudents((prev) =>
        prev.filter((s) => s.id !== requestId)
      );
      toast.success("Student removed successfully");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to remove student"
      );
    }
  };

  return (
    <ProtectedRoute roles={["professor"]}>
      <div className="container mx-auto flex flex-col items-center bg-gray-300 min-h-screen">
          <Navbar/>
        <h1 className="py-10 text-4xl w-full text-center my-5 text-shadow-lg">
          Approved Students
        </h1>

        {loading && (
          <p className="text-muted-foreground">
            Loading students...
          </p>
        )}

        {!loading && students.length === 0 && (
          <p className="text-muted-foreground">
            No approved students yet
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {students.map((req) => (
            <Card key={req.id} className="hover:shadow-lg hover:scale-[1.01] active:scale-[0.99]">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  {req.student.name}
                  <Badge variant="success">Approved</Badge>
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-2 text-sm">
                <p>
                  <strong>Email:</strong>{" "}
                  {req.student.email}
                </p>
                <p>
                  <strong>Department:</strong>{" "}
                  {req.student.department}
                </p>
                <p>
                  <strong>Roll No:</strong>{" "}
                  {req.student.rollNo}
                </p>
                <p>
                  <strong>CPI:</strong>{" "}
                  {req.student.cpi}
                </p>
              </CardContent>

              <CardFooter className="flex justify-end">
                <Button asChild className="mr-5">
                  <Link href={`/projects/past_projects/professor/${req.student.id}`}>
                    View Student's Past Projects
                  </Link>
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive">
                      Remove Student
                    </Button>
                  </AlertDialogTrigger>

                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Remove student?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This will remove the student from
                        this project. This action cannot
                        be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                      <AlertDialogCancel>
                        Cancel
                      </AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() =>
                          removeStudent(req.id)
                        }
                      >
                        Remove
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
