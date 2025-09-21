import { useState } from "react";
import { 
  Calendar, 
  Home, 
  Users, 
  BookOpen, 
  FileText, 
  Bell, 
  BarChart3, 
  Settings,
  UserCheck,
  Upload,
  Clock
} from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import universityLogo from "@assets/generated_images/University_logo_design_ee2bdcce.png";

// Menu items for different user roles
const menuItems = {
  admin: [
    { title: "Dashboard", url: "/", icon: Home },
    { title: "Faculty Management", url: "/faculty", icon: Users },
    { title: "Course Assignment", url: "/courses", icon: BookOpen },
    { title: "Attendance & Leave", url: "/attendance", icon: UserCheck },
    { title: "Documents", url: "/documents", icon: FileText },
    { title: "Analytics", url: "/analytics", icon: BarChart3 },
    { title: "Notifications", url: "/notifications", icon: Bell },
    { title: "Settings", url: "/settings", icon: Settings },
  ],
  faculty: [
    { title: "Dashboard", url: "/", icon: Home },
    { title: "My Profile", url: "/profile", icon: Users },
    { title: "My Courses", url: "/my-courses", icon: BookOpen },
    { title: "Schedule", url: "/schedule", icon: Calendar },
    { title: "Leave Requests", url: "/leave", icon: Clock },
    { title: "My Documents", url: "/my-documents", icon: Upload },
    { title: "Notifications", url: "/notifications", icon: Bell },
  ],
  departmentHead: [
    { title: "Dashboard", url: "/", icon: Home },
    { title: "Department Faculty", url: "/department-faculty", icon: Users },
    { title: "Course Planning", url: "/course-planning", icon: BookOpen },
    { title: "Department Analytics", url: "/department-analytics", icon: BarChart3 },
    { title: "Approval Requests", url: "/approvals", icon: UserCheck },
    { title: "Notifications", url: "/notifications", icon: Bell },
  ]
};

export function AppSidebar() {
  const [location] = useLocation();
  const [userRole] = useState<"admin" | "faculty" | "departmentHead">("admin"); // todo: remove mock functionality
  const items = menuItems[userRole];

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <img 
            src={universityLogo} 
            alt="University Logo" 
            className="h-8 w-12 object-contain"
          />
          <div>
            <h2 className="text-sm font-semibold">Faculty Management</h2>
            <p className="text-xs text-muted-foreground">University System</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            Navigation
            {userRole === "admin" && <Badge variant="secondary" className="ml-2">Admin</Badge>}
            {userRole === "departmentHead" && <Badge variant="secondary" className="ml-2">Dept Head</Badge>}
            {userRole === "faculty" && <Badge variant="secondary" className="ml-2">Faculty</Badge>}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild data-active={location === item.url}>
                    <Link href={item.url} data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <div className="flex items-center gap-3 p-3 rounded-md bg-sidebar-accent">
              <Avatar className="h-8 w-8">
                <AvatarImage src="" alt="User" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">Dr. John Doe</p>
                <p className="text-xs text-muted-foreground capitalize">{userRole.replace(/([A-Z])/g, ' $1').trim()}</p>
              </div>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}