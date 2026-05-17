// MockAPI.io base URL
// Replace this with YOUR MockAPI.io base URL after setting up your project
const BASE_URL = 'https://67f7b84342d66d1aa35a46a2.mockapi.io/api/v1';

// Helper: check response is OK before parsing JSON
async function handleResponse(res) {
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

// Fetch all students
export const getStudents = () =>
  fetch(`${BASE_URL}/students`).then(handleResponse);

// Fetch all attendance records
export const getAttendance = () =>
  fetch(`${BASE_URL}/attendance`).then(handleResponse);

// Fetch all assignments
export const getAssignments = () =>
  fetch(`${BASE_URL}/assignments`).then(handleResponse);

// Create a new assignment
export const createAssignment = (data) =>
  fetch(`${BASE_URL}/assignments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(handleResponse);

// Fetch all notices
export const getNotices = () =>
  fetch(`${BASE_URL}/notices`).then(handleResponse);

// Create a new notice
export const createNotice = (data) =>
  fetch(`${BASE_URL}/notices`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(handleResponse);

// Delete a notice by id
export const deleteNotice = (id) =>
  fetch(`${BASE_URL}/notices/${id}`, { method: 'DELETE' }).then(handleResponse);

// Fetch all users
export const getUsers = () =>
  fetch(`${BASE_URL}/users`).then(handleResponse);

// Create a new user
export const createUser = (data) =>
  fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(handleResponse);

// Update a user by id
export const updateUser = (id, data) =>
  fetch(`${BASE_URL}/users/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(handleResponse);

// Delete a user by id
export const deleteUser = (id) =>
  fetch(`${BASE_URL}/users/${id}`, { method: 'DELETE' }).then(handleResponse);

// Fetch timetable
export const getTimetable = () =>
  fetch(`${BASE_URL}/timetable`).then(handleResponse);
