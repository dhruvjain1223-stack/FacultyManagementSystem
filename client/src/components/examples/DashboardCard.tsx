import { DashboardCard } from '../DashboardCard';
import { Users, BookOpen, Clock, TrendingUp } from 'lucide-react';

export default function DashboardCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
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
  );
}