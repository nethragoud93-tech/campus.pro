import { useState, useEffect } from 'react';
import Loader from '../../components/Loader';
import { getTimetable } from '../../utils/api';

// Fallback data in case API is not set up yet
const FALLBACK_TIMETABLE = [
  { day: 'Monday',    period: '1st', subject: 'Mathematics',    teacher: 'Prof. Sharma',  room: 'A101', time: '9:00 - 10:00' },
  { day: 'Monday',    period: '2nd', subject: 'Physics',         teacher: 'Dr. Verma',     room: 'B203', time: '10:00 - 11:00' },
  { day: 'Monday',    period: '3rd', subject: 'Data Structures', teacher: 'Prof. Mehta',   room: 'Lab-1',time: '11:00 - 12:00' },
  { day: 'Monday',    period: '4th', subject: 'English',         teacher: 'Mrs. Nair',     room: 'C105', time: '2:00 - 3:00' },
  { day: 'Tuesday',   period: '1st', subject: 'Chemistry',       teacher: 'Dr. Gupta',     room: 'B101', time: '9:00 - 10:00' },
  { day: 'Tuesday',   period: '2nd', subject: 'Mathematics',     teacher: 'Prof. Sharma',  room: 'A101', time: '10:00 - 11:00' },
  { day: 'Tuesday',   period: '3rd', subject: 'DBMS',            teacher: 'Prof. Kumar',   room: 'Lab-2',time: '11:00 - 12:00' },
  { day: 'Wednesday', period: '1st', subject: 'OS',              teacher: 'Dr. Singh',     room: 'A202', time: '9:00 - 10:00' },
  { day: 'Wednesday', period: '2nd', subject: 'Physics',         teacher: 'Dr. Verma',     room: 'B203', time: '10:00 - 11:00' },
  { day: 'Thursday',  period: '1st', subject: 'Mathematics',     teacher: 'Prof. Sharma',  room: 'A101', time: '9:00 - 10:00' },
  { day: 'Thursday',  period: '2nd', subject: 'English',         teacher: 'Mrs. Nair',     room: 'C105', time: '10:00 - 11:00' },
  { day: 'Friday',    period: '1st', subject: 'Data Structures', teacher: 'Prof. Mehta',   room: 'Lab-1',time: '9:00 - 10:00' },
  { day: 'Friday',    period: '2nd', subject: 'DBMS',            teacher: 'Prof. Kumar',   room: 'Lab-2',time: '10:00 - 11:00' },
];

export default function Timetable() {
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading]     = useState(true);

  // useEffect — runs once when page loads, fetches timetable from API
  useEffect(() => {
    async function fetchTimetable() {
      try {
        const data = await getTimetable();
        if (Array.isArray(data) && data.length > 0) {
          setTimetable(data);
        } else {
          setTimetable(FALLBACK_TIMETABLE);
        }
      } catch (err) {
        // If API fails, use fallback data so the page still works
        setTimetable(FALLBACK_TIMETABLE);
      } finally {
        setLoading(false);
      }
    }

    fetchTimetable();
  }, []); // empty array = run only once

  if (loading) return <Loader text="Fetching timetable..." />;

  // Group by day for display
  const days = [...new Set(timetable.map((t) => t.day))];

  return (
    <div>
      <div className="page-header">
        <h2>📅 Weekly Timetable</h2>
      </div>

      {days.map((day) => (
        <div key={day} className="section-card">
          <h3>{day}</h3>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Period</th>
                  <th>Time</th>
                  <th>Subject</th>
                  <th>Teacher</th>
                  <th>Room</th>
                </tr>
              </thead>
              <tbody>
                {timetable
                  .filter((t) => t.day === day)
                  .map((entry, index) => (
                    <tr key={index}>
                      <td className="timetable-period">{entry.period}</td>
                      <td>{entry.time}</td>
                      <td><strong>{entry.subject}</strong></td>
                      <td>{entry.teacher}</td>
                      <td>{entry.room}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
