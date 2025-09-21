import { DashboardCard } from "@/components/DashboardCard";
import { AnalyticsChart } from "@/components/AnalyticsChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BookOpen, Clock, TrendingUp, Calendar, FileText, Bell } from "lucide-react";

export default function Dashboard() {
  // todo: remove mock functionality
  const facultyGrowthData = [
    { name: 'Jan', value: 120 },
    { name: 'Feb', value: 119 },
    { name: 'Mar', value: 125 },
    { name: 'Apr', value: 123 },
    { name: 'May', value: 127 },
    { name: 'Jun', value: 124 },
  ];

  const departmentData = [
    { name: 'Computer Science', value: 15 },
    { name: 'Mathematics', value: 12 },
    { name: 'Biology', value: 18 },
    { name: 'Physics', value: 10 },
    { name: 'Chemistry', value: 8 },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight" data-testid="text-dashboard-title">
          Faculty Management Dashboard
        </h1>
        <p className="text-muted-foreground">
          Welcome back! Here's an overview of your university's faculty management system.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard
          title="Total Faculty"
          value="124"
          description="Active faculty members"
          icon={Users}
          trend={{ value: "8", isPositive: true }}
        />
        <DashboardCard
          title="Active Courses"
          value="47"
          description="This semester"
          icon={BookOpen}
          trend={{ value: "3", isPositive: true }}
        />
        <DashboardCard
          title="Pending Leaves"
          value="12"
          description="Awaiting approval"
          icon={Clock}
          trend={{ value: "2", isPositive: false }}
        />
        <DashboardCard
          title="Publications"
          value="89"
          description="This year"
          icon={TrendingUp}
          trend={{ value: "15", isPositive: true }}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnalyticsChart
          title="Faculty Growth Trend"
          type="line"
          data={facultyGrowthData}
          description="Faculty count over the last 6 months"
          height={250}
        />
        <AnalyticsChart
          title="Courses by Department"
          type="bar"
          data={departmentData}
          description="Active courses per department"
          height={250}
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 bg-chart-2 rounded-full" />
              <div className="flex-1">
                <p className="text-sm font-medium">Dr. Sarah Johnson updated her profile</p>
                <p className="text-xs text-muted-foreground">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 bg-chart-1 rounded-full" />
              <div className="flex-1">
                <p className="text-sm font-medium">CS-301 course enrollment opened</p>
                <p className="text-xs text-muted-foreground">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 bg-chart-3 rounded-full" />
              <div className="flex-1">
                <p className="text-sm font-medium">Leave request submitted by Prof. Chen</p>
                <p className="text-xs text-muted-foreground">1 day ago</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <button 
              className="w-full text-left p-3 rounded-lg border hover-elevate active-elevate-2 transition-colors"
              onClick={() => console.log('Add new faculty clicked')}
              data-testid="button-add-faculty"
            >
              <div className="flex items-center gap-3">
                <Users className="h-4 w-4 text-primary" />
                <div>
                  <p className="font-medium text-sm">Add New Faculty</p>
                  <p className="text-xs text-muted-foreground">Register a new faculty member</p>
                </div>
              </div>
            </button>
            <button 
              className="w-full text-left p-3 rounded-lg border hover-elevate active-elevate-2 transition-colors"
              onClick={() => console.log('Create course clicked')}
              data-testid="button-create-course"
            >
              <div className="flex items-center gap-3">
                <BookOpen className="h-4 w-4 text-primary" />
                <div>
                  <p className="font-medium text-sm">Create New Course</p>
                  <p className="text-xs text-muted-foreground">Set up a new course offering</p>
                </div>
              </div>
            </button>
            <button 
              className="w-full text-left p-3 rounded-lg border hover-elevate active-elevate-2 transition-colors"
              onClick={() => console.log('Review documents clicked')}
              data-testid="button-review-documents"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-primary" />
                <div>
                  <p className="font-medium text-sm">Review Documents</p>
                  <p className="text-xs text-muted-foreground">Approve pending submissions</p>
                </div>
              </div>
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}