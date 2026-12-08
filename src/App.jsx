import { useEffect, useMemo, useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import StudentForm from "./components/StudentForm";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import ConfirmModal from "./components/ConfirmModal";

// Sample records so the app is not empty the first time you open it.
// Delete them with the Delete button when you no longer need them.
const SAMPLE_STUDENTS = [
  {
    id: "sample-1", name: "Ananya Rao", regNo: "111424205011",
    email: "ananya.rao@example.com", phone: "9840012345",
    department: "Information Technology", year: "3rd year",
  },
  {
    id: "sample-2", name: "Karthik Menon", regNo: "111424104022",
    email: "karthik.menon@example.com", phone: "9710098765",
    department: "Computer Science", year: "2nd year",
  },
  {
    id: "sample-3", name: "Meera Iyer", regNo: "111424106033",
    email: "meera.iyer@example.com", phone: "8825511223",
    department: "Electronics and Communication", year: "4th year",
  },
];

export default function App() {
  const [students, setStudents] = useLocalStorage("students", SAMPLE_STUDENTS);
  const [editingStudent, setEditingStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All");
  const [message, setMessage] = useState("");

  // hide the confirmation message after a short time
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 2800);
    return () => clearTimeout(timer);
  }, [message]);

  const visibleStudents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter((s) => {
      const matchesDepartment = department === "All" || s.department === department;
      const matchesQuery =
        !q || [s.name, s.regNo, s.email, s.phone, s.department].some((v) => v.toLowerCase().includes(q));
      return matchesDepartment && matchesQuery;
    });
  }, [students, query, department]);

  function handleSave(values) {
    if (editingStudent) {
      setStudents((prev) => prev.map((s) => (s.id === editingStudent.id ? { ...s, ...values } : s)));
      setEditingStudent(null);
      setMessage(values.name + " was updated.");
    } else {
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      setStudents((prev) => [{ id, ...values }, ...prev]);
      setMessage(values.name + " was registered.");
    }
  }

  function handleEdit(student) {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleConfirmDelete() {
    setStudents((prev) => prev.filter((s) => s.id !== studentToDelete.id));
    // if the student being edited was deleted, leave edit mode
    if (editingStudent && editingStudent.id === studentToDelete.id) setEditingStudent(null);
    setMessage(studentToDelete.name + " was deleted.");
    setStudentToDelete(null);
  }

  return (
    <div className="app">
      <header className="top">
        <div>
          <h1>Student Registry</h1>
          <p className="sub">Register students, find them fast, and keep their details up to date.</p>
        </div>
        <p className="count" aria-live="polite">
          <strong>{visibleStudents.length}</strong>
          {visibleStudents.length === students.length
            ? students.length === 1 ? " student" : " students"
            : " of " + students.length + " students"}
        </p>
      </header>

      <main className="layout">
        <StudentForm
          students={students}
          editingStudent={editingStudent}
          onSave={handleSave}
          onCancel={() => setEditingStudent(null)}
        />

        <section aria-label="Registered students">
          <SearchBar
            query={query}
            onQueryChange={setQuery}
            department={department}
            onDepartmentChange={setDepartment}
          />
          <StudentList
            students={visibleStudents}
            totalCount={students.length}
            onEdit={handleEdit}
            onDelete={setStudentToDelete}
          />
        </section>
      </main>

      {studentToDelete && (
        <ConfirmModal
          student={studentToDelete}
          onConfirm={handleConfirmDelete}
          onCancel={() => setStudentToDelete(null)}
        />
      )}

      <div className={"toast" + (message ? " show" : "")} role="status">
        {message}
      </div>
    </div>
  );
}
