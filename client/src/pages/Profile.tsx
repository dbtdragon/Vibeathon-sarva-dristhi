import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { User as UserIcon, Mail, Calendar, LogOut } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { User } from "@shared/schema";

export default function Profile() {
  const { toast } = useToast();
  const { user: rawUser, isAuthenticated, isLoading } = useAuth();
  const user = rawUser as User | undefined;

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      window.location.href = "/";
      return;
    }
  }, [isAuthenticated, isLoading]);

  const logoutMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/auth/logout");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({
        title: "Logged out",
        description: "You have been successfully logged out.",
      });
      setTimeout(() => {
        window.location.href = "/";
      }, 500);
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="space-y-6">
            <Skeleton className="h-12 w-64" />
            <Card>
              <CardHeader>
                <Skeleton className="h-8 w-48" />
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Skeleton className="w-24 h-24 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="h-4 w-32" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect to login
  }

  const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ") || "User";
  const initials = (user.firstName?.[0] || "") + (user.lastName?.[0] || "") || "U";
  const joinedDate = user.createdAt 
    ? new Date(user.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
    : 'Not available';

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold" data-testid="text-profile-title">
              My Profile
            </h1>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="rounded-md"
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Profile Picture and Name */}
              <div className="flex items-center gap-6">
                <Avatar className="w-24 h-24">
                  <AvatarImage 
                    src={user.profileImageUrl || undefined} 
                    alt={fullName}
                    className="object-cover"
                  />
                  <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold" data-testid="text-user-name">
                    {fullName}
                  </h2>
                  <p className="text-muted-foreground">
                    Member since {joinedDate}
                  </p>
                </div>
              </div>

              {/* User Details */}
              <div className="grid md:grid-cols-2 gap-6 pt-6 border-t">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center flex-shrink-0">
                    <UserIcon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-muted-foreground mb-1">Full Name</p>
                    <p className="font-medium" data-testid="text-full-name">
                      {fullName}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-muted-foreground mb-1">Email Address</p>
                    <p className="font-medium break-all" data-testid="text-user-email">
                      {user.email || 'Not provided'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-muted-foreground mb-1">Member Since</p>
                    <p className="font-medium" data-testid="text-join-date">
                      {joinedDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center flex-shrink-0">
                    <UserIcon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-muted-foreground mb-1">Account ID</p>
                    <p className="font-medium text-xs break-all" data-testid="text-user-id">
                      {user.id}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Account Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-md border">
                <div>
                  <h3 className="font-medium mb-1">Manage Account</h3>
                  <p className="text-sm text-muted-foreground">
                    Update your personal information and preferences
                  </p>
                </div>
                <Button variant="outline" className="rounded-md" disabled>
                  Coming Soon
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-md border">
                <div>
                  <h3 className="font-medium mb-1">Order History</h3>
                  <p className="text-sm text-muted-foreground">
                    View your past orders and purchases
                  </p>
                </div>
                <Button variant="outline" className="rounded-md" disabled>
                  Coming Soon
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-md border">
                <div>
                  <h3 className="font-medium mb-1">Logout</h3>
                  <p className="text-sm text-muted-foreground">
                    Sign out of your account
                  </p>
                </div>
                <Button 
                  variant="destructive" 
                  className="rounded-md"
                  onClick={handleLogout}
                  data-testid="button-logout-card"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
