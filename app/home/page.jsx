"use client";

import Link from "next/link";
import ProtectedRoute from "../../components/ProtectedRoute";
import { useAuth } from "../../context/AuthContext";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { User } from "lucide-react";

export default function Home() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex flex-col bg-gray-300">
        {/* Top bar */}
        <div className="flex items-center justify-between px-8 py-6 border-b bg-black text-white h-30">
          <h1 className="text-2xl font-medium ">
            Welcome, {user?.name}
          </h1>

          <Button size="icon" variant="outline" className="text-black hover:bg-gray-300" asChild>
            <Link href="/profile">
              <User className="h-10 w-10" />
            </Link>
          </Button>
        </div>

        {/* Main content */}
        <div className="flex-1 flex items-center justify-center px-6">
          {/* Student dashboard */}
          {user?.role === "student" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
              <Card>
                <CardHeader>
                  <CardTitle>All Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href="/projects">View</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Pending Requests</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href="/projects/pending">View</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>My Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href="/projects/my_projects">View</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Past Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href="/projects/past_projects">
                      View
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>My Past Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href="/projects/past_projects/student">
                      View
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Professor dashboard */}
          {user?.role === "professor" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
              <Card>
                <CardHeader>
                  <CardTitle>Manage Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href="/projects/offered">
                      Open
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Add New Project</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href="/projects/add">
                      Create
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Past Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href="/projects/past_projects/professor">
                      View
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Admin dashboard */}
          {user?.role === "admin" && (
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Admin Dashboard</CardTitle>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link href="/admin">Open</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
