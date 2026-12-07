import { test, expect } from '@playwright/test';
import { validateStudent } from '../src/utils/validation';
test('validates whitespace, numeric uniqueness, and GPA boundaries', () => {
  const valid = { name: 'Samira', id: '5', major: 'Physics', gpa: '0', courses: '' };
  expect(validateStudent(valid, [])).toEqual({});
  expect(validateStudent({ ...valid, gpa: '4' }, [])).toEqual({});
  for (const gpa of ['', ' ', '-0.1', '4.1', 'Infinity', 'abc']) expect(validateStudent({ ...valid, gpa }, [])).toHaveProperty('gpa');
  for (const id of ['', 'abc', '1.5', '-1']) expect(validateStudent({ ...valid, id }, [])).toHaveProperty('id');
  expect(validateStudent({ ...valid, id: '0005' }, [{ id: '5' }])).toHaveProperty('id');
  expect(validateStudent({ ...valid, name: ' ', major: ' ' }, [])).toEqual({ name: 'Full name is required.', major: 'Major is required.' });
});
