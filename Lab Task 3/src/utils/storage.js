import { canonicalId } from './validation';
export const STORAGE_KEY = 'campus.lab3.students.v1';
function isStudent(student) {
  return student && typeof student.id === 'string' && /^\d+$/.test(student.id) &&
    typeof student.name === 'string' && Boolean(student.name.trim()) &&
    typeof student.major === 'string' && Boolean(student.major.trim()) &&
    typeof student.gpa === 'number' && Number.isFinite(student.gpa) && student.gpa >= 0 && student.gpa <= 4 &&
    typeof student.credits === 'number' && Number.isFinite(student.credits) && student.credits >= 0 &&
    typeof student.avatar === 'string' && Array.isArray(student.courses) &&
    student.courses.every(course => course && typeof course.courseName === 'string' && typeof course.color === 'string');
}
export function readStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return { students: null, warning: '' };
    const students = JSON.parse(raw);
    if (!Array.isArray(students) || !students.every(isStudent) || new Set(students.map(s => canonicalId(s.id))).size !== students.length) throw new Error('Invalid roster');
    return { students, warning: '' };
  } catch {
    return { students: null, warning: 'Saved students could not be read. The sample roster has been loaded.' };
  }
}
