import StudentCard from "./StudentCard";

export default function StudentList({ students, totalCount, onEdit, onDelete }) {
  if (totalCount === 0) {
    return (
      <div className="empty">
        <h3>No students registered yet</h3>
        <p>Fill in the form to register the first student.</p>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="empty">
        <h3>No students match your search</h3>
        <p>Check the spelling, or clear the filters to see everyone.</p>
      </div>
    );
  }

  return (
    <div className="grid">
      {students.map((student) => (
        <StudentCard key={student.id} student={student} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
