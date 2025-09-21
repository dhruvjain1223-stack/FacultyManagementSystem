import { AnalyticsChart } from "@/components/AnalyticsChart";
import { DashboardCard } from "@/components/DashboardCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, TrendingUp, Users, BookOpen, Award, FileText } from "lucide-react";

export default function Analytics() {
  // todo: remove mock functionality
  const facultyGrowthData = [
    { name: 'Jan', value: 118 },
    { name: 'Feb', value: 119 },
    { name: 'Mar', value: 122 },
    { name: 'Apr', value: 123 },
    { name: 'May', value: 124 },
    { name: 'Jun', value: 124 },
    { name: 'Jul', value: 125 },
    { name: 'Aug', value: 127 },
    { name: 'Sep', value: 126 },
    { name: 'Oct', value: 124 },
    { name: 'Nov', value: 125 },
    { name: 'Dec', value: 124 }
  ];

  const departmentDistribution = [
    { name: 'Computer Science', value: 35 },
    { name: 'Mathematics', value: 25 },
    { name: 'Biology', value: 28 },
    { name: 'Physics', value: 18 },
    { name: 'Chemistry', value: 18 }
  ];

  const courseEnrollmentData = [
    { name: 'Fall 2023', value: 1840 },
    { name: 'Spring 2024', value: 1920 },
    { name: 'Summer 2024', value: 680 },
    { name: 'Fall 2024', value: 2100 }
  ];

  const publicationData = [
    { name: '2019', value: 45 },
    { name: '2020', value: 52 },
    { name: '2021', value: 61 },
    { name: '2022', value: 73 },
    { name: '2023', value: 84 },
    { name: '2024', value: 89 }
  ];

  const workloadData = [
    { name: 'Dr. Sarah Johnson', value: 12 },
    { name: 'Prof. Michael Chen', value: 15 },
    { name: 'Dr. Emily Rodriguez', value: 14 },
    { name: 'Dr. James Wilson', value: 8 },
    { name: 'Dr. Maria Garcia', value: 13 }
  ];

  const leaveData = [
    { name: 'Jan', value: 3 },
    { name: 'Feb', value: 5 },
    { name: 'Mar', value: 8 },
    { name: 'Apr', value: 4 },
    { name: 'May', value: 6 },
    { name: 'Jun', value: 12 }
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2" data-testid="text-analytics-title">
          <BarChart3 className="h-6 w-6" />
          Analytics & Reports
        </h1>
        <p className="text-muted-foreground">
          Comprehensive analytics and insights into faculty performance and institutional metrics.
        </p>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard
          title="Faculty Retention Rate"
          value="94.2%"
          description="Year-over-year retention"
          icon={Users}
          trend={{ value: "2.1%", isPositive: true }}
        />
        <DashboardCard
          title="Avg. Course Load"
          value="3.8"
          description="Courses per faculty"
          icon={BookOpen}
          trend={{ value: "0.3", isPositive: false }}
        />
        <DashboardCard
          title="Research Output"
          value="89"
          description="Publications this year"
          icon={Award}
          trend={{ value: "15", isPositive: true }}
        />
        <DashboardCard
          title="Document Approval Rate"
          value="87%"
          description="Approved submissions"
          icon={FileText}
          trend={{ value: "5%", isPositive: true }}
        />
      </div>

      {/* Faculty Analytics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Faculty Analytics</span>
            <Badge variant="secondary">Updated Daily</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AnalyticsChart
              title="Faculty Growth Trend"
              type="line"
              data={facultyGrowthData}
              description="Total faculty count over the past year"
              height={250}
            />
            <AnalyticsChart
              title="Faculty by Department"
              type="pie"
              data={departmentDistribution}
              description="Distribution of faculty across departments"
              height={250}
            />
          </div>
        </CardContent>
      </Card>

      {/* Academic Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Course Enrollment Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <AnalyticsChart
              title="Enrollment by Semester"
              type="bar"
              data={courseEnrollmentData}
              description="Student enrollment across semesters"
              height={300}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Research Publications</CardTitle>
          </CardHeader>
          <CardContent>
            <AnalyticsChart
              title="Publications by Year"
              type="line"
              data={publicationData}
              description="Faculty publication output over time"
              height={300}
            />
          </CardContent>
        </Card>
      </div>

      {/* Faculty Workload & Leave Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Faculty Workload Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <AnalyticsChart
              title="Teaching Hours per Week"
              type="bar"
              data={workloadData}
              description="Weekly teaching load by faculty"
              height={300}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Leave Requests Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <AnalyticsChart
              title="Leave Requests by Month"
              type="line"
              data={leaveData}
              description="Monthly leave request patterns"
              height={300}
            />
          </CardContent>
        </Card>
      </div>

      {/* Department Performance Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Department Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <h3 className="font-semibold text-lg">Computer Science</h3>
              <div className="space-y-2 mt-3">
                <p className="text-sm text-muted-foreground">35 Faculty</p>
                <p className="text-sm text-muted-foreground">15 Courses</p>
                <p className="text-sm text-muted-foreground">28 Publications</p>
                <Badge variant="default" className="bg-chart-2">Excellent</Badge>
              </div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <h3 className="font-semibold text-lg">Mathematics</h3>
              <div className="space-y-2 mt-3">
                <p className="text-sm text-muted-foreground">25 Faculty</p>
                <p className="text-sm text-muted-foreground">12 Courses</p>
                <p className="text-sm text-muted-foreground">22 Publications</p>
                <Badge variant="default" className="bg-chart-2">Excellent</Badge>
              </div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <h3 className="font-semibold text-lg">Biology</h3>
              <div className="space-y-2 mt-3">
                <p className="text-sm text-muted-foreground">28 Faculty</p>
                <p className="text-sm text-muted-foreground">18 Courses</p>
                <p className="text-sm text-muted-foreground">19 Publications</p>
                <Badge variant="default" className="bg-chart-3">Good</Badge>
              </div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <h3 className="font-semibold text-lg">Physics</h3>
              <div className="space-y-2 mt-3">
                <p className="text-sm text-muted-foreground">18 Faculty</p>
                <p className="text-sm text-muted-foreground">10 Courses</p>
                <p className="text-sm text-muted-foreground">15 Publications</p>
                <Badge variant="default" className="bg-chart-3">Good</Badge>
              </div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <h3 className="font-semibold text-lg">Chemistry</h3>
              <div className="space-y-2 mt-3">
                <p className="text-sm text-muted-foreground">18 Faculty</p>
                <p className="text-sm text-muted-foreground">8 Courses</p>
                <p className="text-sm text-muted-foreground">11 Publications</p>
                <Badge variant="default" className="bg-chart-4">Average</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}