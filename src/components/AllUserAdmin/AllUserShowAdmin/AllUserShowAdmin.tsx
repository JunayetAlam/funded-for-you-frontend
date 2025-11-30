"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search } from "lucide-react"
import { useGetAllUserAdminQuery, useUpdateUserAdminMutation } from "@/redux/api/userApi"
import { useSearchParams, useRouter } from "next/navigation"
import { toast } from "sonner"
import { Pagination } from "@/components/Global/Pagination"

export type TUser = {
  id: string;
  fullName: string;
  email: string;
  status: "ACTIVE" | "BLOCKED" ;
  profile: string | null;
  location: string | null;
  authType: "EMAIL" | "GOOGLE" | "FACEBOOK";
  role: "USER" | "ADMIN" | "SUPER_ADMIN";
  phoneNumber: string | null;
  createdAt?: string;
};

export default function AllUserShowAdmin() {
  
  const params = useSearchParams();
  const router = useRouter();
  const page = Number(params.get("page")) || 1;

  // Get all users
  const { data, isLoading } = useGetAllUserAdminQuery([
    { name: "page", value: page },
    { name: "limit", value: "10" },
  ]);

  const users: TUser[] = data?.data?.users || [];

  // Mutation for updating user status
  const [updateUserStatus, { isLoading: isStatusUpdating }] = useUpdateUserAdminMutation()

  const [searchTerm, setSearchTerm] = useState("")

  // Filter users
  const filteredUsers = users.filter(
    (user) =>
      user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalPages = data?.meta?.totalPage || 1;

  const handleStatusUpdate = async (user: TUser) => {
    const newStatus = user.status === "BLOCKED" ? "ACTIVE" : "BLOCKED";

    await updateUserStatus({
      id: user.id,
      data: { status: newStatus },
    });
  toast.success("User status updated successfully");
    // Refresh page after update
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="container mx-auto">

        {/* Header */}
        <div className="mb-8 lg:pt-[100px]">
          <h1 className="text-3xl md:text-4xl font-bold">User Management</h1>
          <p className="text-muted-foreground">Manage and monitor all users in your system</p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm">
          <div className="overflow-x-auto">

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Join Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody colSpan={12}>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id} className="hover:bg-muted/50">
                    
                    <TableCell className="font-medium">{user.fullName}</TableCell>

                    <TableCell className="text-sm">{user.email}</TableCell>

                    <TableCell className="text-sm">{user.role}</TableCell>

                    <TableCell>
                      <Badge
                        variant={
                          user.status === "ACTIVE"
                            ? "default"
                            : user.status === "BLOCKED"
                            ? "destructive"
                            : "outline"
                        }
                      >
                        {user.status}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-sm">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : "-"}
                    </TableCell>

                    <TableCell className="text-right">
                      <Button
                        size="sm"
                        variant={user.status === "BLOCKED" ? "default" : "destructive"}
                        disabled={isStatusUpdating}
                        onClick={() => handleStatusUpdate(user)}
                      >
                        {user.status === "BLOCKED" ? "Unban" : "Ban"}
                      </Button>
                    </TableCell>

                  </TableRow>
                ))}
              </TableBody>

             
            </Table>
             {/* Pagination */}

           
          </div>
          
        </div>
             <div className=" mt-4">
               { totalPages > 1 &&  <Pagination totalPages={totalPages}  />}
             </div>
        {/* Empty State */}
        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No users found</p>
          </div>
        )}

        {/* Count */}
        <div className="mt-6 text-sm text-muted-foreground">
          Showing {filteredUsers.length} of {users.length} users
        </div>

      </div>
    </div>
  )
}
