import { FacultyCard } from '../FacultyCard';
import facultyImage from '@assets/generated_images/Faculty_profile_placeholder_7a157a40.png';

export default function FacultyCardExample() {
  // todo: remove mock functionality
  const handleViewProfile = (id: string) => {
    console.log('View profile clicked for faculty:', id);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      <FacultyCard
        id="1"
        name="Dr. Sarah Johnson"
        email="sarah.johnson@university.edu"
        phone="+1 (555) 123-4567"
        department="Computer Science"
        position="Associate Professor"
        specialization={["Machine Learning", "Data Science", "AI Ethics"]}
        coursesCount={4}
        publicationsCount={23}
        imageUrl={facultyImage}
        status="active"
        onViewProfile={handleViewProfile}
      />
      <FacultyCard
        id="2"
        name="Prof. Michael Chen"
        email="michael.chen@university.edu"
        phone="+1 (555) 234-5678"
        department="Mathematics"
        position="Professor"
        specialization={["Applied Mathematics", "Statistics", "Probability Theory", "Linear Algebra"]}
        coursesCount={3}
        publicationsCount={45}
        status="on-leave"
        onViewProfile={handleViewProfile}
      />
      <FacultyCard
        id="3"
        name="Dr. Emily Rodriguez"
        email="emily.rodriguez@university.edu"
        phone="+1 (555) 345-6789"
        department="Biology"
        position="Assistant Professor"
        specialization={["Molecular Biology", "Genetics"]}
        coursesCount={5}
        publicationsCount={18}
        status="active"
        onViewProfile={handleViewProfile}
      />
    </div>
  );
}