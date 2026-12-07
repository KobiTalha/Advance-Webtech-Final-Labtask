import { useState } from 'react';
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
  function handleSubmit(event) { event.preventDefault(); }
  return (
    <section className="registration" id="registration" aria-labelledby="registration-heading">
      <div><p className="eyebrow">GROW THE COMMUNITY</p><h2 id="registration-heading">Register a student</h2><p>Start a new academic journey. Add a student to your campus directory.</p></div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">{fields.map(({ key, label, ...attributes }) => <div className={`form-field field-${key}`} key={key}><label htmlFor={`register-${key}`}>{label}</label><input {...attributes} id={`register-${key}`} value={values[key]} onChange={event => setValues(previous => ({ ...previous, [key]: event.target.value }))} /></div>)}</div>
        <button type="submit" className="primary-button">Add student</button>
      </form>
    </section>
  );
}
AddStudentForm.propTypes = {};
