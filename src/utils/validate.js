import { DEPARTMENTS, YEARS } from "../constants";

// Returns an object like { name: "message", email: "message" }.
// An empty object means the form is valid.
export function validateStudent(values, students, editingId) {
  const errors = {};

  const name = values.name.trim();
  if (!name) errors.name = "Enter the student's full name.";
  else if (name.length < 3) errors.name = "Name must be at least 3 characters.";
  else if (!/^[A-Za-z][A-Za-z .]*$/.test(name))
    errors.name = "Use only letters, spaces and dots in the name.";

  const regNo = values.regNo.trim();
  if (!regNo) errors.regNo = "Enter the register number.";
  else if (!/^[A-Za-z0-9]{6,15}$/.test(regNo))
    errors.regNo = "Use 6 to 15 letters or digits, with no spaces.";
  else if (
    students.some(
      (s) => s.id !== editingId && s.regNo.toLowerCase() === regNo.toLowerCase()
    )
  )
    errors.regNo = "This register number is already registered.";

  const email = values.email.trim();
  if (!email) errors.email = "Enter an email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "Enter a valid email, like name@example.com.";
  else if (
    students.some(
      (s) => s.id !== editingId && s.email.toLowerCase() === email.toLowerCase()
    )
  )
    errors.email = "This email is already registered.";

  const phone = values.phone.trim();
  if (!phone) errors.phone = "Enter a phone number.";
  else if (!/^[6-9]\d{9}$/.test(phone))
    errors.phone = "Enter a 10-digit mobile number starting with 6, 7, 8 or 9.";

  if (!values.department) errors.department = "Choose a department.";
  else if (!DEPARTMENTS.some((d) => d.name === values.department))
    errors.department = "Choose a department from the list.";

  if (!values.year) errors.year = "Choose a year.";
  else if (!YEARS.includes(values.year)) errors.year = "Choose a year from the list.";

  return errors;
}
