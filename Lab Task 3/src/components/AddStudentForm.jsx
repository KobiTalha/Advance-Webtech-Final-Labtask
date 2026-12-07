import { useContext, useEffect, useState } from 'react';
import { StudentContext } from '../context/StudentContext';
import { validateStudent } from '../utils/validation';
const emptyForm = { name: '', id: '', major: '', gpa: '', courses: '' };
const fields = [
  { key: 'name', label: 'Full Name', placeholder: 'e.g. Samira Khan', autoComplete: 'name' },
  { key: 'id', label: 'Student ID', placeholder: 'e.g. 2026005', inputMode: 'numeric' },
  { key: 'major', label: 'Major', placeholder: 'e.g. Computer Science' },
  { key: 'gpa', label: 'GPA', placeholder: '0.00 – 4.00', inputMode: 'decimal' },
  { key: 'courses', label: 'Courses (comma-separated)', placeholder: 'e.g. Algorithms, Databases' },
];
export default function AddStudentForm() {
  const [values, setValues] = useState(emptyForm);
  const { students, loading, addStudent } = useContext(StudentContext);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 3000);
    return () => clearTimeout(timer);
  }, [notice]);
  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateStudent(values, students);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) { document.getElementById('register-' + firstInvalid).focus(); return; }
    const submissionErrors = addStudent(values);
    if (Object.keys(submissionErrors).length) { setErrors(submissionErrors); return; }
    setValues(emptyForm);
    setNotice({ message: values.name.trim() + ' was added to the directory.' });
  }
  return (
    <section className="registration" id="registration" aria-labelledby="registration-heading">
      <div><p className="eyebrow">GROW THE COMMUNITY</p><h2 id="registration-heading">Register a student</h2><p>Start a new academic journey. Add a student to your campus directory.</p></div>
      <form onSubmit={handleSubmit} noValidate>
        {notice && <p className="success-notice" role="status">{notice.message}</p>}<div className="form-grid">{fields.map(({ key, label, ...attributes }) => <div className={`form-field field-${key}`} key={key}><label htmlFor={`register-${key}`}>{label}</label><input {...attributes} id={`register-${key}`} required={key !== "courses"} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `error-${key}` : undefined} value={values[key]} onChange={event => setValues(previous => ({ ...previous, [key]: event.target.value }))} />{errors[key] && <p className="field-error" id={`error-${key}`}>{errors[key]}</p>}</div>)}</div>
        <button type="submit" disabled={loading} className="primary-button">Add student</button>
      </form>
    </section>
  );
}
AddStudentForm.propTypes = {};



