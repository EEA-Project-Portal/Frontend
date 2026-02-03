"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../../../services/api";
import ProtectedRoute from "../../../../components/ProtectedRoute";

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
      <div className="container px-30 py-10">
        <h1 className="text-3xl font-semibold mb-6">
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

        <div className="flex flex-col gap-6">
          {students.map((req) => (
            <Card key={req.id}>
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
