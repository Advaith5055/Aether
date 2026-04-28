import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { User, Mail, Phone, Building, Shield, Save, LogOut } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — LogiTrack" },
      { name: "description", content: "Manage your LogiTrack profile and account settings." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user, isAuthenticated, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [company, setCompany] = useState(user?.company ?? "");
  const [saved, setSaved] = useState(false);

  if (!isAuthenticated || !user) {
    navigate({ to: "/login" });
    return null;
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, phone, company });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    logout();
    navigate({ to: "/" });
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center border-b border-border/60 px-4 bg-card gap-3">
            <SidebarTrigger />
            <h1 className="text-base font-semibold text-foreground">Profile</h1>
          </header>
          <main className="flex-1 p-6 overflow-auto">
            <div className="max-w-2xl mx-auto space-y-6">
              {/* Profile header */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="size-8 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{user.name}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <Shield className="size-3.5" /> {user.role}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Edit form */}
              <Card>
                <CardHeader>
                  <CardTitle>Account Information</CardTitle>
                  <CardDescription>Update your personal details</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSave} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="p-name">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                        <Input id="p-name" className="pl-10" value={name} onChange={(e) => setName(e.target.value)} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="p-email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                        <Input id="p-email" className="pl-10" value={user.email} disabled />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="p-phone">Phone</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                        <Input id="p-phone" className="pl-10" placeholder="+91 00000 00000" value={phone} onChange={(e) => setPhone(e.target.value)} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="p-company">Company</Label>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                        <Input id="p-company" className="pl-10" placeholder="Your company name" value={company} onChange={(e) => setCompany(e.target.value)} />
                      </div>
                    </div>
                    <div className="flex items-center gap-3 pt-2">
                      <Button type="submit">
                        <Save className="size-4 mr-2" /> Save Changes
                      </Button>
                      {saved && <span className="text-sm text-emerald-600 font-medium">Saved!</span>}
                    </div>
                  </form>
                </CardContent>
              </Card>

              {/* Logout */}
              <Card>
                <CardContent className="pt-6">
                  <Button variant="destructive" onClick={handleLogout}>
                    <LogOut className="size-4 mr-2" /> Sign Out
                  </Button>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
