import { AnalyticsChart } from '../AnalyticsChart';

export default function AnalyticsChartExample() {
  // todo: remove mock functionality
  const facultyData = [
    { name: 'Jan', value: 120 },
    { name: 'Feb', value: 119 },
    { name: 'Mar', value: 125 },
    { name: 'Apr', value: 123 },
    { name: 'May', value: 127 },
    { name: 'Jun', value: 124 },
  ];

  const courseData = [
    { name: 'Computer Science', value: 15 },
    { name: 'Mathematics', value: 12 },
    { name: 'Biology', value: 18 },
    { name: 'Physics', value: 10 },
    { name: 'Chemistry', value: 8 },
  ];

  const departmentData = [
    { name: 'CS', value: 35 },
    { name: 'Math', value: 25 },
    { name: 'Biology', value: 20 },
    { name: 'Physics', value: 15 },
    { name: 'Other', value: 5 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4">
      <AnalyticsChart
        title="Faculty Growth"
        type="line"
        data={facultyData}
        description="Total faculty members over time"
        xAxisKey="name"
        yAxisKey="value"
        height={250}
      />
      <AnalyticsChart
        title="Courses by Department"
        type="bar"
        data={courseData}
        description="Number of active courses per department"
        xAxisKey="name"
        yAxisKey="value"
        height={250}
      />
      <div className="lg:col-span-2">
        <AnalyticsChart
          title="Faculty Distribution"
          type="pie"
          data={departmentData}
          description="Faculty distribution across departments"
          xAxisKey="name"
          yAxisKey="value"
          height={300}
        />
      </div>
    </div>
  );
}