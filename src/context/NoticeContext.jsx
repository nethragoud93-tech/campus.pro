import { createContext, useContext, useState, useEffect } from 'react';
import { getNotices } from '../utils/api';

// Create the context
const NoticeContext = createContext();

// NoticeProvider gives notices to any component
export function NoticeProvider({ children }) {
  const [notices, setNotices] = useState([]);

  // Fetch notices when the app loads
  useEffect(() => {
    loadNotices();
  }, []);

  async function loadNotices() {
    try {
      const data = await getNotices();
      // MockAPI returns array — take latest 5
      setNotices(Array.isArray(data) ? data.slice(-5).reverse() : []);
    } catch (err) {
      console.error('Failed to load notices:', err);
      setNotices([]);
    }
  }

  // Add a notice locally (after successful API post)
  function addNotice(notice) {
    setNotices((prev) => [notice, ...prev]);
  }

  // Remove a notice locally by id
  function removeNotice(id) {
    setNotices((prev) => prev.filter((n) => n.id !== id));
  }

  // Refresh from API
  function refreshNotices() {
    loadNotices();
  }

  return (
    <NoticeContext.Provider value={{ notices, addNotice, removeNotice, refreshNotices }}>
      {children}
    </NoticeContext.Provider>
  );
}

// Custom hook
export function useNotices() {
  return useContext(NoticeContext);
}
