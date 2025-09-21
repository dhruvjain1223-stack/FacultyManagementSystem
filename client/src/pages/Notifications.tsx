import { useState } from "react";
import { NotificationCard } from "@/components/NotificationCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, CheckCheck, Filter, Trash2 } from "lucide-react";

export default function Notifications() {
  const [filter, setFilter] = useState("all");

  // todo: remove mock functionality
  const [notifications, setNotifications] = useState([
    {
      id: "1",
      title: "New Leave Request",
      message: "Dr. Sarah Johnson has submitted a leave request for December 15-20, 2024. Please review and approve.",
      type: "info" as const,
      priority: "medium" as const,
      timestamp: "2 hours ago",
      isRead: false
    },
    {
      id: "2",
      title: "Course Assignment Updated",
      message: "CS-301 Advanced Machine Learning has been successfully assigned to Dr. Sarah Johnson for Fall 2024 semester.",
      type: "success" as const,
      priority: "low" as const,
      timestamp: "1 day ago",
      isRead: true
    },
    {
      id: "3",
      title: "System Maintenance",
      message: "The faculty management system will undergo scheduled maintenance on Friday, Dec 8th from 2:00 AM - 4:00 AM EST.",
      type: "warning" as const,
      priority: "high" as const,
      timestamp: "3 days ago",
      isRead: false
    },
    {
      id: "4",
      title: "Document Upload Failed",
      message: "Failed to upload research paper 'Machine Learning in Education.pdf'. Please check file format and size.",
      type: "error" as const,
      priority: "medium" as const,
      timestamp: "1 week ago",
      isRead: false
    },
    {
      id: "5",
      title: "Faculty Profile Updated",
      message: "Prof. Michael Chen has updated his research profile with new publications.",
      type: "info" as const,
      priority: "low" as const,
      timestamp: "2 weeks ago",
      isRead: true
    },
    {
      id: "6",
      title: "Course Enrollment Complete",
      message: "BIO-101 Introduction to Biology has reached maximum capacity (50/50 students).",
      type: "success" as const,
      priority: "medium" as const,
      timestamp: "3 weeks ago",
      isRead: true
    }
  ]);

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const handleDismiss = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, isRead: true }))
    );
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const filteredNotifications = notifications.filter(notif => {
    switch (filter) {
      case "unread": return !notif.isRead;
      case "high": return notif.priority === "high";
      case "medium": return notif.priority === "medium";
      case "low": return notif.priority === "low";
      default: return true;
    }
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const priorityCounts = {
    high: notifications.filter(n => n.priority === "high").length,
    medium: notifications.filter(n => n.priority === "medium").length,
    low: notifications.filter(n => n.priority === "low").length
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2" data-testid="text-notifications-title">
            <Bell className="h-6 w-6" />
            Notifications
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-2">
                {unreadCount} unread
              </Badge>
            )}
          </h1>
          <p className="text-muted-foreground">
            Stay updated with important system notifications and alerts.
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline"
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
            data-testid="button-mark-all-read"
          >
            <CheckCheck className="h-4 w-4 mr-2" />
            Mark All Read
          </Button>
          <Button 
            variant="outline"
            onClick={handleClearAll}
            disabled={notifications.length === 0}
            data-testid="button-clear-all"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Clear All
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Bell className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold" data-testid="text-total-notifications">
                  {notifications.length}
                </p>
                <p className="text-sm text-muted-foreground">Total</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-destructive rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">{priorityCounts.high}</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-destructive">{priorityCounts.high}</p>
                <p className="text-sm text-muted-foreground">High Priority</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-chart-3 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">{priorityCounts.medium}</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-chart-3">{priorityCounts.medium}</p>
                <p className="text-sm text-muted-foreground">Medium Priority</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-chart-2 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">{unreadCount}</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-chart-2">{unreadCount}</p>
                <p className="text-sm text-muted-foreground">Unread</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filter Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 flex-wrap">
            <Badge
              variant={filter === "all" ? "default" : "secondary"}
              className="cursor-pointer hover-elevate"
              onClick={() => setFilter("all")}
              data-testid="filter-all"
            >
              All ({notifications.length})
            </Badge>
            <Badge
              variant={filter === "unread" ? "default" : "secondary"}
              className="cursor-pointer hover-elevate"
              onClick={() => setFilter("unread")}
              data-testid="filter-unread"
            >
              Unread ({unreadCount})
            </Badge>
            <Badge
              variant={filter === "high" ? "destructive" : "secondary"}
              className="cursor-pointer hover-elevate"
              onClick={() => setFilter("high")}
              data-testid="filter-high"
            >
              High Priority ({priorityCounts.high})
            </Badge>
            <Badge
              variant={filter === "medium" ? "default" : "secondary"}
              className="cursor-pointer hover-elevate"
              onClick={() => setFilter("medium")}
              data-testid="filter-medium"
            >
              Medium Priority ({priorityCounts.medium})
            </Badge>
            <Badge
              variant={filter === "low" ? "default" : "secondary"}
              className="cursor-pointer hover-elevate"
              onClick={() => setFilter("low")}
              data-testid="filter-low"
            >
              Low Priority ({priorityCounts.low})
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Notifications List */}
      <div className="space-y-4">
        {filteredNotifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            {...notification}
            actionButton={
              notification.title.includes("Leave Request") ? {
                label: "Review Request",
                onClick: () => console.log('Review request clicked')
              } : notification.title.includes("Upload Failed") ? {
                label: "Retry Upload",
                onClick: () => console.log('Retry upload clicked')
              } : undefined
            }
            onMarkAsRead={handleMarkAsRead}
            onDismiss={handleDismiss}
          />
        ))}
      </div>

      {filteredNotifications.length === 0 && (
        <Card className="py-12">
          <CardContent className="text-center">
            <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No notifications found</h3>
            <p className="text-muted-foreground">
              {filter === "all" 
                ? "You're all caught up! No notifications to display."
                : `No ${filter} notifications to display.`
              }
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}