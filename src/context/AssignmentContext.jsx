import { createContext, useContext, useState, useEffect } from 'react';
import { getAssignments } from '../utils/api';

// Create the context
const AssignmentContext = createContext();

// AssignmentProvider gives assignments to any component
export function AssignmentProvider({ children }) {
  const [assignments, setAssignments] = useState([]);

  // Fetch assignments when the app loads
  useEffect(() => {
    loadAssignments();
  }, []);

  async function loadAssignments() {
    try {
      const data = await getAssignments();
      setAssignments(Array.isArray(data) ? data.reverse() : []);
    } catch (err) {
      console.error('Failed to load assignments:', err);
      setAssignments([
        { id: 1, title: 'Integration Problems - Chapter 5', subject: 'Mathematics',    dueDate: '2026-05-20', status: 'Pending' },
        { id: 2, title: 'Lab Report: Optics Experiment',   subject: 'Physics',         dueDate: '2026-05-18', status: 'Submitted' },
        { id: 3, title: 'Binary Search Tree Implementation',subject: 'Data Structures', dueDate: '2026-05-22', status: 'Pending' },
        { id: 4, title: 'Essay: Modern Literature',         subject: 'English',         dueDate: '2026-05-15', status: 'Submitted' },
        { id: 5, title: 'ER Diagram for Library System',    subject: 'DBMS',            dueDate: '2026-05-25', status: 'Pending' },
      ]);
    }
  }

  // Add an assignment locally
  function addAssignment(assignment) {
    setAssignments((prev) => [assignment, ...prev]);
  }

  // Remove an assignment locally by id
  function removeAssignment(id) {
    setAssignments((prev) => prev.filter((a) => a.id !== id));
  }

  return (
    <AssignmentContext.Provider value={{ assignments, addAssignment, removeAssignment }}>
      {children}
    </AssignmentContext.Provider>
  );
}

// Custom hook
export function useAssignments() {
  return useContext(AssignmentContext);
}
