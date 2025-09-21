import { CourseCard } from '../CourseCard';
import facultyImage from '@assets/generated_images/Faculty_profile_placeholder_7a157a40.png';

export default function CourseCardExample() {
  // todo: remove mock functionality
  const handleManageCourse = (id: string) => {
    console.log('Manage course clicked for:', id);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      <CourseCard
        id="cs301"
        courseCode="CS-301"
        courseName="Advanced Machine Learning"
        instructor={{
          name: "Dr. Sarah Johnson",
          imageUrl: facultyImage
        }}
        schedule={{
          days: ["Mon", "Wed", "Fri"],
          time: "10:00 AM - 11:30 AM",
          room: "Tech Hall 205"
        }}
        semester="Fall 2024"
        credits={3}
        enrolledStudents={28}
        maxCapacity={30}
        status="active"
        onManageCourse={handleManageCourse}
      />
      <CourseCard
        id="math205"
        courseCode="MATH-205"
        courseName="Statistical Analysis"
        instructor={{
          name: "Prof. Michael Chen"
        }}
        schedule={{
          days: ["Tue", "Thu"],
          time: "2:00 PM - 3:30 PM",
          room: "Science Building 301"
        }}
        semester="Fall 2024"
        credits={4}
        enrolledStudents={25}
        maxCapacity={35}
        status="upcoming"
        onManageCourse={handleManageCourse}
      />
      <CourseCard
        id="bio101"
        courseCode="BIO-101"
        courseName="Introduction to Biology"
        instructor={{
          name: "Dr. Emily Rodriguez"
        }}
        schedule={{
          days: ["Mon", "Wed", "Fri"],
          time: "9:00 AM - 10:00 AM",
          room: "Life Sciences 102"
        }}
        semester="Fall 2024"
        credits={3}
        enrolledStudents={45}
        maxCapacity={50}
        status="active"
        onManageCourse={handleManageCourse}
      />
    </div>
  );
}