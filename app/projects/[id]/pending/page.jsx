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
import Link from "next/link";

export default function PendingStudents() {
  const { id } = useParams();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await api.get(
          `/projects/pending-requests/${id}`
        );
        setRequests(res.data);
      } catch (err) {
        alert(
          err.response?.data?.message ||
            "Failed to load requests"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, [id]);

  const approveRequest = async (requestId) => {
    await api.post(`/requests/approve/${requestId}`);
    setRequests((prev) =>
      prev.filter((r) => r.id !== requestId)
    );
  };

  const declineRequest = async (requestId) => {
    await api.post(`/requests/decline/${requestId}`);
    setRequests((prev) =>
      prev.filter((r) => r.id !== requestId)
    );
  };

  return (
    <ProtectedRoute roles={["professor"]}>
      <div className="container px-30 py-20">
        <h1 className="text-3xl font-semibold mb-6">
          Pending Student Requests
        </h1>

        {loading && (
          <p className="text-muted-foreground">
            Loading requests...
          </p>
        )}

        {!loading && requests.length === 0 && (
          <div className="text-muted-foreground">
            No pending requests
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {requests.map((req) => (
          <Card key={req.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                {req.student.name}
                <Badge variant="secondary">Pending</Badge>
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-2 text-sm">
              <p>
                <strong>Email:</strong> {req.student.email}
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
                <strong>CPI:</strong> {req.student.cpi}
              </p>
              <p className="pt-2">
                <strong>Message:</strong>
              </p>
              <p className="text-muted-foreground">
                {req.message || "No message provided"}
              </p>
            </CardContent>

            <CardFooter className="flex gap-3 justify-end">
              <Button asChild className="mr-5">
                <Link href={`/projects/past_projects/professor/${req.student.id}`}>
                  View Student's Past Projects
                </Link>
              </Button>

              <Button onClick={() => approveRequest(req.id)}>
                Approve
              </Button>

              <Button
                variant="destructive"
                onClick={() => declineRequest(req.id)}
              >
                Decline
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      </div>
    </ProtectedRoute>
  );
}
