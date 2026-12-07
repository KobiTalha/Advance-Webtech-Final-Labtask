// Treat numeric IDs with leading zeroes as the same student identity.
export function canonicalId(value) { return value.trim().replace(/^0+(?=\d)/, ''); }
export function validateStudent(values, students) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Full name is required.';
  if (!/^\d+$/.test(values.id.trim())) errors.id = 'Student ID must contain digits only.';
  else if (students.some(student => canonicalId(student.id) === canonicalId(values.id))) errors.id = 'This student ID already exists.';
  if (!values.major.trim()) errors.major = 'Major is required.';
  if (!values.gpa.trim() || !Number.isFinite(Number(values.gpa)) || Number(values.gpa) < 0 || Number(values.gpa) > 4) errors.gpa = 'Enter a GPA between 0 and 4.0.';
  return errors;
}
